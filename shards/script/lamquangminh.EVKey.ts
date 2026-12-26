import { inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

/** Reads one file from a zip. The last match of the name is in the central directory. */
function zipEntry(zip: Buffer, name: string) {
	const entry = zip.lastIndexOf(name) - 46;
	if (entry < 0 || zip.readUInt32LE(entry) !== 0x02014b50) throw new Error(`${name} not found`);
	const offset = zip.readUInt32LE(entry + 42);
	const data = offset + 30 + zip.readUInt16LE(offset + 26) + zip.readUInt16LE(offset + 28);
	const bytes = zip.subarray(data, data + zip.readUInt32LE(entry + 20));
	return zip.readUInt16LE(entry + 10) ? inflateRawSync(bytes) : bytes;
}

/** ProductVersion from the version resource of an exe. Embedded files can have their own, which come first. */
function productVersion(exe: Buffer) {
	const at = exe.lastIndexOf('ProductVersion\0', undefined, 'utf16le');
	const version = /^\0*(\d+(?:\.\d+)+)/.exec(exe.toString('utf16le', at + 30, at + 100))?.[1];
	if (at < 0 || !version) throw new Error('ProductVersion not found');
	return version;
}

// The release tag has no version. The exe reports 6.0.5.0, which winget-pkgs writes as 6.0.5.
export default defineShard(async () => {
	const { rawTag } = await getLatestReleaseFromRedirect({ owner: 'lamquangminh', repo: 'EVKey' });
	const url = `https://github.com/lamquangminh/EVKey/releases/download/${rawTag}/EVKey.zip`;
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	const exe = zipEntry(Buffer.from(await response.arrayBuffer()), 'x64/EVKey64.exe');

	return {
		version: productVersion(exe).replace(/^(\d+\.\d+\.\d+)\.0$/, '$1'),
		urls: () => [url],
		replace: true,
	};
});
