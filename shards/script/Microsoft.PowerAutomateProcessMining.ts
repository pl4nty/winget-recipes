import { inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';

const url = 'https://download.microsoft.com/download/16645fda-2e38-495d-8728-46978c479c1e/PowerAutomateProcessMining_8wekyb3d8bbwe.msixbundle';

/** Reads one file from a zip without downloading the rest of it. */
async function zipEntry(url: string, name: string) {
	const range = async (range: string) => {
		const response = await fetch(url, { headers: { Range: `bytes=${range}` } });
		if (response.status !== 206) throw new Error(`${url} returned ${response.status}`);
		return Buffer.from(await response.arrayBuffer());
	};
	const size = Number((await fetch(url, { method: 'HEAD' })).headers.get('content-length'));
	// The bundle has six files, so its central directory fits in the tail.
	const directory = await range(`${Math.max(size - 65536, 0)}-${size - 1}`);
	const entry = directory.lastIndexOf(name) - 46;
	if (entry < 0 || directory.readUInt32LE(entry) !== 0x02014b50) throw new Error(`${name} not found in ${url}`);
	const offset = directory.readUInt32LE(entry + 42);
	const header = await range(`${offset}-${offset + 29}`);
	const data = offset + 30 + header.readUInt16LE(26) + header.readUInt16LE(28);
	const bytes = await range(`${data}-${data + directory.readUInt32LE(entry + 20) - 1}`);
	return directory.readUInt16LE(entry + 10) ? inflateRawSync(bytes) : bytes;
}

export default defineShard(async () => {
	const manifest = (await zipEntry(url, 'AppxMetadata/AppxBundleManifest.xml')).toString();
	const version = /<Identity\b[^>]*\sVersion="([^"]+)"/i.exec(manifest)?.[1];
	if (!version) throw new Error('No Identity Version in the bundle manifest');

	return {
		version,
		urls: () => [url],
		replace: true,
	};
});
