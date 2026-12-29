export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://downloads.blastiq.com/installers/shotplus6/production/shotplus6.installer.production.exe',
	],
});
