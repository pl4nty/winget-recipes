export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://citavibackoffice.blob.core.windows.net/setup/Citavi7Setup.msi'],
});
