export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://community.royalapps.com/t/royal-ts-v6-and-earlier-previous-versions/231.md',
		regex: /RoyalTSInstaller_(5\.\d+\.\d+\.\d+)\.msi/i,
	},
	urls: [
		{
			url: 'https://download.royalapps.com/RoyalTS/RoyalTSInstaller_{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://community.royalapps.com/t/royal-ts-v6-and-earlier-previous-versions/231',
	},
});
