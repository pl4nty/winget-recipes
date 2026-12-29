export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://files.vovsoft.com/filename-lister.exe',
		'https://files.vovsoft.com/filename-lister-portable.zip',
	],
	replace: true,
});
