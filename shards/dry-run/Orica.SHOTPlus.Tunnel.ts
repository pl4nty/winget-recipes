export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://downloads.blastiq.com/installers/shotplust/production/shotplust.installer.production.exe',
	],
});
