import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const page = 'https://www.botproductions.com/iconview/download.html';

// The page only names the release (3.02). Upstream versions add the build from the installer's file version (3.2.147.0 -> 3.2.147).
export default defineShard(async () => {
	const html = await fetch(page).then((response) => response.text());
	const {
		captures: { release },
	} = match(html, /href="download\/IconViewer(?<release>\d+(?:\.\d+)+)-Setup-x64\.exe"/, 'No IconViewer x64 installer found');
	const urls = ['x64', 'x86'].map((architecture) => new URL(`download/IconViewer${release}-Setup-${architecture}.exe`, page).href);

	const response = await fetch(urls[0]!);
	if (!response.ok) throw new Error(`${urls[0]} returned ${response.status}`);
	const installer = Buffer.from(await response.arrayBuffer());
	const info = installer.indexOf(Buffer.from([0xbd, 0x04, 0xef, 0xfe])); // VS_FIXEDFILEINFO signature
	if (info < 0) throw new Error('No file version in the IconViewer installer');
	const [minor, major, build] = [8, 10, 14].map((offset) => installer.readUInt16LE(info + offset));

	return { version: `${major}.${minor}.${build}`, urls: () => urls };
});
