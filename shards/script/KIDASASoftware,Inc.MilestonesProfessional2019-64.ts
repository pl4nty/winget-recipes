import { defineShard } from 'anthelion';

// The MSI always reports the same ProductVersion, so the package uses 025.<build date>. The build date is the
// last-saved time in the MSI summary information, which InstallShield writes near the start of the file.
const url = 'https://kidasa.com/download/Milestones-Professional-2019-64bit.msi';

// Format ID of the summary information property set (F29F85E0-4FF9-1068-AB91-08002B27B3D9).
const SUMMARY_INFORMATION = Buffer.from('e0859ff2f94f6810ab9108002b27b3d9', 'hex');
const LAST_SAVED = 13;

export default defineShard(async () => {
	const response = await fetch(url, { headers: { range: 'bytes=0-262143' } });
	if (response.status !== 206) throw new Error(`${url} returned ${response.status} for a range request`);
	const msi = Buffer.from(await response.arrayBuffer());
	const id = msi.indexOf(SUMMARY_INFORMATION);
	if (id < 0) throw new Error('No summary information found in the MSI');

	// The format ID is at offset 28 of the stream, followed by the offset of the section with the properties.
	const section = id - 28 + msi.readUInt32LE(id + 16);
	const count = msi.readUInt32LE(section + 4);
	const property = Array.from({ length: count }, (_, index) => section + 8 + index * 8).find((at) => msi.readUInt32LE(at) === LAST_SAVED);
	if (property === undefined) throw new Error('No last-saved time found in the MSI');
	const fileTime = msi.readBigUInt64LE(section + msi.readUInt32LE(property + 4) + 4);
	const saved = new Date(Number(fileTime / 10_000n) - 11_644_473_600_000);

	return {
		version: `025.${saved.toISOString().slice(0, 10).replaceAll('-', '.')}`,
		urls: () => [url],
		replace: true,
	};
});
