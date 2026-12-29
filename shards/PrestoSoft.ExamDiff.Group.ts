const site = 'https://www.prestosoft.com';

export default {
	'PrestoSoft.ExamDiff': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.prestosoft.com/edp_examdiff.asp',
			regex:
				/^(?=[\s\S]*?"softwareVersion":"(?<version>\d+(?:\.\d+)+)")(?=[\s\S]*?file=ed(?<code>\d+)_setup\.exe)/i,
		},
		urls: ['https://www.prestosoft.com/download/ed{captures.code}_setup.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.prestosoft.com/edp_edhistory.asp',
		},
	}),
	// The download page sets each offered major's current build next to its major/minor
	// code (170 for 17.0), which the installer file names carry; the newest build wins. The build history page's
	// entry for that build becomes the release notes, passed as a data: URL so the rest
	// of the page is left out.
	'PrestoSoft.ExamDiff.Pro': defineShard({
		strategy: async () => {
			const download = await fetch(`${site}/edp_download.asp`).then((response) => response.text());
			const [[, code, version] = []] = [
				...download.matchAll(/\$\('#version(\d+)'\)\.text\('(\d+(?:\.\d+)+)'\)/g),
			].sort(([, , a], [, , b]) => Anthelion.compareVersions(b!, a!));
			if (!version) throw new Error('No ExamDiff Pro version found');

			const history = await fetch(`${site}/edp_buildhistory.asp`).then((response) =>
				response.text(),
			);
			const {
				groups: [entry],
			} = Anthelion.match(
				history,
				new RegExp(`(<h3[^>]*>Build ${version!.replaceAll('.', '\\.')}\\b[\\s\\S]*?</ul>)`),
			);
			const [major, minor] = version!.split('.');

			return { version: version!, data: { code, entry, major, minor } };
		},
		urls: ({ data: { code } }) =>
			['x64', 'Win32', 'arm64'].map((arch) => `${site}/download/edpro${code}_${arch}_setup.exe`),
		releaseNotes: ({ data: { entry, major, minor } }) => ({
			source: 'html',
			sourceUrl: `data:text/html,${encodeURIComponent(entry)}`,
			releaseNotesUrl: `${site}/edp_buildhistory.asp#${major}.${minor}`,
			cleanup: false,
		}),
	}),
};
