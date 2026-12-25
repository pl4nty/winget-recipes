export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://onepix.app/en/download',
		regex: /\/ONEPIX\/SETUP\/OnepixSetup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://onepix-site.s3.eu-north-1.amazonaws.com/ONEPIX/SETUP/OnepixSetup_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://onepix.app/en/news',
	},
});
