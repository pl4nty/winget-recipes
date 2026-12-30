export default defineShard({
	strategy: 'static',
	version: { source: 'file' },
	urls: [
		{
			url: 'https://netkiosk.co.uk/wp-content/uploads/2026/10/NetkioskEdgeKioskBasicSetup.zip',
			nestedInstallerMatches: ['NetkioskEdgeKioskBasicSetup.exe'],
		},
	],
});
