import { defineShard } from 'anthelion';

const url = 'https://www.easycutstudio.com/EasyCutStudio6-64bit.exe';

// Only the installer names its version: "Easy Cut Studio 6.027" has file version 6.0.2.7, which sits in the first few hundred KB.
export default defineShard(async () => {
	const response = await fetch(url, { headers: { range: 'bytes=0-1048575' } });
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	const installer = Buffer.from(await response.arrayBuffer());
	const info = installer.indexOf(Buffer.from([0xbd, 0x04, 0xef, 0xfe])); // VS_FIXEDFILEINFO signature
	if (info < 0) throw new Error('No file version in the Easy Cut Studio installer');
	const [major, ...decimals] = [10, 8, 14, 12].map((offset) => installer.readUInt16LE(info + offset));

	return {
		version: `${major}.${decimals.join('')}`,
		urls: () => [url],
		releaseNotes: { releaseNotesUrl: 'https://www.easycutstudio.com/download.html' },
		replace: true,
	};
});
