export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://emcosoftware.com/remote-installer/whats-new/6',
		regex: /">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://storage.emcosoftware.com/download/archive/remoteinstaller/v6/RemoteInstallerSetup-{version}.exe',
	],
	releaseNotes: { releaseNotesUrl: 'https://emcosoftware.com/remote-installer/whats-new/6' },
});
