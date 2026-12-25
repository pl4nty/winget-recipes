export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/ufraw/rss',
		regex:
			/\/files\/ufraw\/ufraw-(?<version>\d+(?:\.\d+)+)\/ufraw-[\d.]+-(?<build>\d+)-setup\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/ufraw/files/ufraw/ufraw-{version}/ufraw-{version}-{captures.build}-setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://ufraw.sourceforge.net/',
	},
});
