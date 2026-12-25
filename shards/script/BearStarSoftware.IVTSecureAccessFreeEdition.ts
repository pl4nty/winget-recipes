import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The downloads page links only the zip files, and lags behind the setup file (28.0 while 28.1 is out),
// so later minor versions of the setup file are tried too.
export default defineShard(async () => {
	const page = await fetch('https://www.ivtssh.nl/downloads/').then((response) => response.text());
	const {
		captures: { major, minor },
	} = match(page, /\/wp-content\/Downloads\/ivtfree_(?<major>\d+)_(?<minor>\d+)\.zip/i, 'No IVT Free download found');

	const url = (version: string) => `https://www.ivtssh.nl/wp-content/Downloads/IVTFreeEdition-Setup-${version}.exe`;
	const candidates = Array.from({ length: 6 }, (_, i) => `${major}.${Number(minor) + i}`);
	const live = await Promise.all(candidates.map(async (version) => (await fetch(url(version), { method: 'HEAD' })).ok));
	const version = candidates.filter((_, i) => live[i]).at(-1);
	if (!version) throw new Error(`No setup file found from version ${major}.${minor}`);

	return {
		version,
		urls: () => [url(version)],
		releaseNotes: { releaseNotesUrl: 'https://www.ivtssh.nl/release-notes/' },
	};
});
