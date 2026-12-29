export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://files.rootsmagic.com/RM9/RootsMagic9Setup.exe',
		'https://files.rootsmagic.com/RM9/RootsMagic9SetupX64.exe',
	],
	replace: true,
});
