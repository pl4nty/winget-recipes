export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://emcosoftware.com/remote-shutdown/download',
		regex: /Version\s+(?<version>7\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://storage.emcosoftware.com/download/archive/remoteshutdown/v7/RemoteShutdownSetup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://emcosoftware.com/remote-shutdown/whats-new',
	},
});
