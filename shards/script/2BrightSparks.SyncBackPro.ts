import { defineShard } from 'anthelion';

const base = 'https://www.2brightsparks.com/assets/software';

// The change log page blocks CI, but the installers don't. The unversioned installer is always the newest build,
// so the version comes from the version resource (VS_FIXEDFILEINFO) at its start.
export default defineShard(async () => {
	const response = await fetch(`${base}/SyncBackPro64_Setup.exe`, { headers: { Range: 'bytes=0-1999999' } });
	if (response.status !== 206) throw new Error(`SyncBackPro64_Setup.exe returned ${response.status}`);
	const file = Buffer.from(await response.arrayBuffer());
	const info = file.indexOf(Buffer.from('bd04effe', 'hex'));
	if (info === -1) throw new Error('No version resource found in SyncBackPro64_Setup.exe');
	const version = [10, 8, 14, 12].map((offset) => file.readUInt16LE(info + offset)).join('.');

	return {
		version,
		urls: () => [`${base}/SyncBack/SyncBackPro64_Setup.${version}.exe`],
		releaseNotes: { releaseNotesUrl: 'https://www.2brightsparks.com/syncback/changes.html' },
	};
});
