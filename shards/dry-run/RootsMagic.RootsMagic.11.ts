export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://files.rootsmagic.com/RM11/RootsMagic-11-Setup.exe',
		'https://files.rootsmagic.com/RM11/RootsMagic-11-Setup-x64.exe',
	],
	replace: true,
});
