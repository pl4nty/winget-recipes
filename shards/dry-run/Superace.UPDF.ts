export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.updf.com/updf/basic/win/updf-9000000000-win-full.exe',
		'https://download.updf.cn/updf/basic/win/updf-8000000000-win-full.exe',
	],
});
