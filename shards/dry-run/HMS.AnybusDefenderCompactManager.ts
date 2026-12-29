export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://hmsnetworks.blob.core.windows.net/nlw/docs/default-source/products/anybus/monitored/software/setup_abdcmngr.exe.exe',
	],
});
