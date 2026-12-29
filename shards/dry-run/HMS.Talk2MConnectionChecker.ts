export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://hmsnetworks.blob.core.windows.net/nlw/docs/default-source/products/ewon/monitored/software/talk2m-connection-checker.msi',
	],
});
