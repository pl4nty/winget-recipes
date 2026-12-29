export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://files.vovsoft.com/disk-benchmark.exe',
		'https://files.vovsoft.com/disk-benchmark-portable.zip',
	],
	replace: true,
});
