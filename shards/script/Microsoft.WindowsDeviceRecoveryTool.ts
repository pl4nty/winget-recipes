import { constants, inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const installer = 'WindowsDeviceRecoveryToolInstaller.exe';

async function range(url: string, start: number, end: number) {
	const response = await fetch(url, { headers: { range: `bytes=${start}-${end}` } });
	if (response.status !== 206) throw new Error(`${url} returned ${response.status} for a range request`);
	return Buffer.from(await response.arrayBuffer());
}

// aka.ms/wdrt redirects to the current zip (277 MB), which has no version in its URL. So read only the zip's
// directory and the start of the installer in it, whose ProductVersion (3.17) is packaged as 3.17.0.
export default defineShard(async () => {
	const { url, headers } = await fetch('https://aka.ms/wdrt', { method: 'HEAD' });
	const state = headers.get('etag');
	const size = Number(headers.get('content-length'));
	if (!url.endsWith('.zip') || !state || !size) throw new Error(`No WDRT zip found at ${url}`);

	const directory = await range(url, Math.max(0, size - 65536), size - 1);
	const entry = directory.lastIndexOf(installer);
	const header = directory.lastIndexOf('PK\x01\x02', entry, 'latin1');
	if (entry < 0 || header < 0) throw new Error(`${installer} is not in ${url}`);
	const offset = directory.readUInt32LE(header + 42);

	const file = await range(url, offset, Math.min(offset + 2097151, size - 1));
	const data = file.subarray(30 + file.readUInt16LE(26) + file.readUInt16LE(28));
	const resource = inflateRawSync(data, { finishFlush: constants.Z_SYNC_FLUSH }).toString('utf16le');
	const parts = match(resource, /ProductVersion\0+(\d+(?:\.\d+)+)/, 'No ProductVersion found').groups[0].split('.');
	while (parts.length < 3) parts.push('0');

	return { version: parts.join('.'), urls: () => [url], state, replace: true };
});
