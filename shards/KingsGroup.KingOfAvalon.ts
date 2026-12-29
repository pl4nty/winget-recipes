export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://koa-pc.kingsgroupgames.com/dlfile-official/'],
	state: {
		source: 'response-header',
		url: 'https://koa-pc.kingsgroupgames.com/dlfile-official/',
		header: 'etag',
	},
	replace: true,
});
