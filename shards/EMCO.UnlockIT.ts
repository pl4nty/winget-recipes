export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://emcosoftware.com/unlock-it/download',
		regex: /Version\s+(?<version>(?<major>\d+)\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://storage.emcosoftware.com/download/archive/unlockit/v{captures.major}/UnLockITSetup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://emcosoftware.com/unlock-it/whats-new',
	},
});
