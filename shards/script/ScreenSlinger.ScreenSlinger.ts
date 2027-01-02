import { defineShard } from 'anthelion';
import ky from 'ky';

// The notes start with "New: ...", which the json release notes source takes for a URL and tries to
// fetch, so they are passed as a data URL instead.
export default defineShard(async () => {
	const { version, notes } = await ky('https://screenslinger.com/version.json').json<{
		version: string;
		notes: { en: string };
	}>();

	return {
		version,
		urls: () => [
			`https://screenslinger.com/ScreenSlinger-${version}.exe`,
			`https://screenslinger.com/ScreenSlinger-Setup-${version}.exe`,
		],
		releaseNotes: {
			source: 'plain-text',
			sourceUrl: `data:text/plain;charset=utf-8,${encodeURIComponent(notes.en)}`,
			releaseNotesUrl: 'https://screenslinger.com/changelog',
			cleanup: false,
		},
	};
});
