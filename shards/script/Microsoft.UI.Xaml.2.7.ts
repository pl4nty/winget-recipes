import { inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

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
	const release = await getLatestRelease({
		owner: 'microsoft',
		repo: 'microsoft-ui-xaml',
		sortByVersion: true,
		perPage: 100,
		tagRegex: '^v2\\.7\\.',
		assetRegex: '^Microsoft\\.UI\\.Xaml\\.2\\.7\\.(?:arm|arm64|x64|x86)\\.appx$',
	});
	const x64 = release.urls().find((url) => url.endsWith('.x64.appx'))!;
	const manifest = zipEntry(await download(x64), 'AppxManifest.xml').toString();
	const version = /<Identity\b[^>]*\sVersion="([^"]+)"/i.exec(manifest)?.[1];
	if (!version) throw new Error('No Identity Version in the package manifest');

	return {
		version,
		urls: release.urls,
	};
});
