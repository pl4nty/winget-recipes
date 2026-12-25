export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://treexy.com/media/hp2pzxol/driverfusionfreesetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://treexy.com/media/hp2pzxol/driverfusionfreesetup.exe',
		header: 'etag',
	},
	replace: true,
});
