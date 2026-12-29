export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://files.vovsoft.com/keyboard-lights.exe',
		'https://files.vovsoft.com/keyboard-lights-portable.zip',
	],
	replace: true,
});
