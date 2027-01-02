import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The file name (1.0.0) is not the product version, so the version comes from the installer's
// version resource (VS_FIXEDFILEINFO), which reads 1.0.2 as in winget-pkgs.
export default defineShard(async () => {
	const page = await fetch('https://www.notch.one/downloads').then((response) => response.text());
	const {
		captures: { file },
	} = match(
		page,
		/NotchLC_QuicktimeAVI\/(?<file>NotchLC_Quicktime_AVI_Plugin_\d+(?:\.\d+)+\.exe)/i,
		'No NotchLC QuickTime and AVI plugin found',
	);
	const url = `https://cloudreleases.notch.one/NotchLC_QuicktimeAVI/${file}`;
	const response = await fetch(url, { headers: { Range: 'bytes=0-2999999' } });
	if (!response.ok) throw new Error(`${file} returned ${response.status}`);
	const contents = Buffer.from(await response.arrayBuffer());
	const info = contents.indexOf(Buffer.from('bd04effe', 'hex'));
	if (info === -1) throw new Error(`No version resource found in ${file}`);

	return {
		version: [10, 8, 14].map((offset) => contents.readUInt16LE(info + offset)).join('.'),
		urls: () => [{ url, architecture: 'x64' }],
		releaseNotes: { releaseNotesUrl: 'https://www.notch.one/downloads' },
	};
});
