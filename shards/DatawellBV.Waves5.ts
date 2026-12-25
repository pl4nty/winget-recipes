export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://datawell.nl/downloads/datawell_waves5_installer.msi'],
	state: {
		source: 'response-header',
		url: 'https://datawell.nl/downloads/datawell_waves5_installer.msi',
		header: 'last-modified',
	},
	replace: true,
});
