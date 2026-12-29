export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://ke.yuanfudao.com/tutor-app-version/api/apps/products/542',
		path: 'current',
	},
	urls: ['url'],
});
