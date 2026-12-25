export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jtl-software.de/download',
		regex:
			/https:\/\/downloads\.jtl-software\.de\/setup-jtl-wawi_(?<version>\d+(?:\.\d+)+)_(?<build>[\w-]+)\.exe/i,
	},
	urls: ['https://downloads.jtl-software.de/setup-jtl-wawi_{version}_{captures.build}.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.jtl-software.com/de/warenwirtschaftssystem-software/jtl-wawi-download/changelog/',
	},
});
