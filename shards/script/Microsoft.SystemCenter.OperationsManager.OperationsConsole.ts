import { inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';

const url = 'https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCOM_2025.zip';

/** Reads one file from a zip without downloading the rest of it. */
async function zipEntry(url: string, name: string) {
	const range = async (range: string) => {
		const response = await fetch(url, { headers: { Range: `bytes=${range}` } });
		if (response.status !== 206) throw new Error(`${url} returned ${response.status}`);
		return Buffer.from(await response.arrayBuffer());
	};
	const size = Number((await fetch(url, { method: 'HEAD' })).headers.get('content-length'));
	const tail = await range(`${Math.max(size - 65557, 0)}-${size - 1}`);
	const end = tail.lastIndexOf('PK\x05\x06', undefined, 'latin1');
	const start = tail.readUInt32LE(end + 16);
	const directory = await range(`${start}-${start + tail.readUInt32LE(end + 12) - 1}`);
	const entry = directory.indexOf(name) - 46;
	if (entry < 0) throw new Error(`${name} not found in ${url}`);
	const offset = directory.readUInt32LE(entry + 42);
	const header = await range(`${offset}-${offset + 29}`);
	const data = offset + 30 + header.readUInt16LE(26) + header.readUInt16LE(28);
	const bytes = await range(`${data}-${data + directory.readUInt32LE(entry + 20) - 1}`);
	return directory.readUInt16LE(entry + 10) ? inflateRawSync(bytes) : bytes;
}

// OMConsole.msi is over 100 MB, so read its version (10.25.10132.0) from a small setup file of the same build.
// winget-pkgs leaves out the last part.
export default defineShard(async () => {
	const dll = await zipEntry(url, 'setup/amd64/Microsoft.Mom.Sdk.UserRoleSetup.dll');
	const at = dll.indexOf('ProductVersion\0', 0, 'utf16le');
	const version = /^\0*(\d+\.\d+\.\d+)\.\d+\0/.exec(dll.toString('utf16le', at + 30, at + 100))?.[1];
	if (at < 0 || !version) throw new Error('Operations Manager version not found');

	return {
		version,
		urls: () => [url],
		replace: true,
	};
});
