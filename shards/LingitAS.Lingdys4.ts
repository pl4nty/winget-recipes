export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download2.lingit.no/update/LingX4/Lingdys_4-Installer.msi'],
	state: {
		source: 'response-header',
		url: 'https://download2.lingit.no/update/LingX4/Lingdys_4-Installer.msi',
		header: 'etag',
	},
	replace: true,
});
