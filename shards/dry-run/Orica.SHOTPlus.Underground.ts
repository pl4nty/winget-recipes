export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://downloads.blastiq.com/installers/shotplusug/production/shotplusug.installer.production.exe',
	],
});
