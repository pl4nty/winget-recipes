export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.yunxiu.meitu.com/api/v1/client/newest?app_region=meituyunxiu',
		path: 'data.pro_win.version',
	},
	urls: ['data.pro_win.extension.url'],
});
