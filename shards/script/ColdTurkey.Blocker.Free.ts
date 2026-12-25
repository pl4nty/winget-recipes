import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const news = 'https://getcoldturkey.com/news/';

// The installer only reports 4.9; the news page has the full version as "Blocker 4.9(2)".
export default defineShard(async () => {
	const [notes, download] = await Promise.all(
		[news, 'https://getcoldturkey.com/download/win/'].map((url) => fetch(url).then((response) => response.text())),
	);
	// Match the newest entry whatever its format, so that a new format fails instead of giving an older version.
	const {
		groups: [entry],
	} = match(notes, /Blocker (\d[^\s<]*)/, 'No Cold Turkey Blocker version found');
	const {
		captures: { release, patch },
	} = match(entry, /^(?<release>\d+\.\d+)\((?<patch>\d+)\)$/, `Unexpected Cold Turkey Blocker version ${entry}`);
	const {
		groups: [path],
	} = match(download, /(\/files\/Cold_Turkey_Installer\.exe\?v=\w+)/, 'No Cold Turkey Blocker installer found');

	return {
		version: `${release}.${patch}`,
		urls: () => [`https://getcoldturkey.com${path}`],
		releaseNotes: { releaseNotesUrl: news },
		replace: true,
	};
});
