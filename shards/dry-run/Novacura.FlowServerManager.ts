export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://home.novacuraflow.com/Downloads/flow%206/latest/Novacura%20Flow%20Server%20Manager%20Installer.exe',
	],
});
