export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://diy.angrymiao.com/api/version-manager/history-version?app_code=AM_Master&platform=windows',
		path: 'data.0.version',
	},
	urls: ['data.0.url'],
});
