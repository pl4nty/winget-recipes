export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mamp.info/en/windows/',
		regex: /MAMP-PRO\/Windows\/MAMP-PRO\/MAMP-MAMP-PRO-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://downloads.mamp.info/MAMP-PRO/Windows/MAMP-PRO/MAMP-MAMP-PRO-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mamp.info/en/release-notes/windows/#v{version}',
	},
});
