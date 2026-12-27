export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://brinno.com/pages/brinno-bcc2000-time-lapse-camera-command-center',
		regex:
			/https:\/\/www\.brinnosupport\.com\/support\/Download\/Command-Center\/BrinnoConnector_(\d+(?:\.\d+)+)_Installer\.zip/i,
	},
	urls: [
		{
			url: 'https://www.brinnosupport.com/support/Download/Command-Center/BrinnoConnector_{version}_Installer.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
