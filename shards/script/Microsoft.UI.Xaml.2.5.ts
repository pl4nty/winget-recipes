import { inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';

/** Reads one file from a zip. The last match of the name is in the central directory. */
function zipEntry(zip: Buffer, name: string) {
	const entry = zip.lastIndexOf(name) - 46;
	if (entry < 0 || zip.readUInt32LE(entry) !== 0x02014b50) throw new Error(`${name} not found`);
	const offset = zip.readUInt32LE(entry + 42);
	const data = offset + 30 + zip.readUInt16LE(offset + 26) + zip.readUInt16LE(offset + 28);
	const bytes = zip.subarray(data, data + zip.readUInt32LE(entry + 20));
	return zip.readUInt16LE(entry + 10) ? inflateRawSync(bytes) : bytes;
}

async function download(url: string) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	return Buffer.from(await response.arrayBuffer());
}

export default defineShard(async () => {
	const { versions } = await fetch('https://api.nuget.org/v3-flatcontainer/microsoft.ui.xaml/index.json').then(
		(response) => response.json() as Promise<{ versions: string[] }>,
	);
	const latest = versions
		.filter((version) => /^2\.5\.\d+$/.test(version))
		.sort((a, b) => Number(a.split('.')[2]) - Number(b.split('.')[2]))
		.at(-1);
	const url = `https://globalcdn.nuget.org/packages/microsoft.ui.xaml.${latest}.nupkg`;
	const appx = zipEntry(await download(url), 'tools/AppX/x64/Release/Microsoft.UI.Xaml.2.5.appx');
	const manifest = zipEntry(appx, 'AppxManifest.xml').toString();
	const version = /<Identity\b[^>]*\sVersion="([^"]+)"/i.exec(manifest)?.[1];
	if (!version) throw new Error('No Identity Version in the package manifest');

	return {
		version,
		urls: () => (['x64', 'x86', 'arm64', 'arm'] as const).map((architecture) => ({ url, architecture })),
	};
});
