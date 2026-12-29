export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.eizo.co.jp/update/ScreenInStyle.json',
		path: 'update_info.0.package.version',
	},
	urls: ['update_info.0.package.urls.en', 'update_info.0.package.urls.ja'],
});
