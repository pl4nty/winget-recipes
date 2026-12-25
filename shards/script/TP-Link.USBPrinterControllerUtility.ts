import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { inflateRawSync } from 'node:zlib';

// TP-Link lists the utility without a version and stores each upload under a dated
// path, so the current link is read from a product support page and the version is
// read from the installer inside the zip. The installer pads the last part with a
// zero (1.22.0104), but the package does not (1.22.104).
function readEntry(zip: Buffer, name: string) {
	const directory = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
	if (directory < 0) throw new Error('No zip central directory found');
	let offset = zip.readUInt32LE(directory + 16);
	for (let entries = zip.readUInt16LE(directory + 10); entries > 0; entries--) {
		const nameEnd = offset + 46 + zip.readUInt16LE(offset + 28);
		if (zip.toString('utf8', offset + 46, nameEnd).split('/').at(-1)!.toLowerCase() === name) {
			const local = zip.readUInt32LE(offset + 42);
			const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
			const data = zip.subarray(start, start + zip.readUInt32LE(offset + 20));
			return zip.readUInt16LE(offset + 10) === 0 ? data : inflateRawSync(data);
		}
		offset = nameEnd + zip.readUInt16LE(offset + 30) + zip.readUInt16LE(offset + 32);
	}
	throw new Error(`${name} is missing from the zip`);
}

export default defineShard(async () => {
	const page = await (await fetch('https://www.tp-link.com/us/support/download/archer-c7/v5/')).text();
	const {
		groups: [url],
	} = match(
		page,
		/(https:\/\/static\.tp-link\.com\/upload\/software\/[\d/]+\/USB_Printer_Controller_Utility_Windows\.zip)/,
		'No USB Printer Controller Utility link found',
	);
	const response = await fetch(url);
	if (!response.ok) throw new Error(`USB Printer Controller Utility returned ${response.status}`);
	const setup = readEntry(Buffer.from(await response.arrayBuffer()), 'setup.exe');
	const resources = setup.subarray(setup.indexOf(Buffer.from('VS_VERSION_INFO', 'utf16le')));
	const {
		groups: [productVersion],
	} = match(resources.toString('utf16le'), /ProductVersion\0+(\d+(?:\.\d+)+)/, 'No ProductVersion found in setup.exe');

	return {
		version: productVersion.split('.').map(Number).join('.'),
		urls: () => [{ url, nestedInstallerMatches: ['setup.exe'] }],
		replace: true,
	};
});
