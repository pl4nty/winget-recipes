export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://downloadcloudcti.blob.core.windows.net/files/setups/coligoconnectconfigurationsetup.exe',
	],
});
