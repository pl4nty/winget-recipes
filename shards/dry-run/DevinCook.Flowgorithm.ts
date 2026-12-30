export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'http://flowgorithm.org/download/files/Flowgorithm-Setup.zip',
			nestedInstallerMatches: ['Flowgorithm Installer.msi'],
		},
	],
});
