export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.enigmaprotector.com/en/downloads/changelogenigmavb.html',
		regex: />(?<version>\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://www.enigmaprotector.com/assets/files/enigmavb.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.enigmaprotector.com/en/downloads/changelogenigmavb.html',
	},
	replace: true,
});
