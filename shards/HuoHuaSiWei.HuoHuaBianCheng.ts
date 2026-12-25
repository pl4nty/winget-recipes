export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.huohua.cn/api/versions?appUniqId=cn.huohua.programming&platform=windows&version=1.0.0',
		path: 'data.app_version.version',
	},
	urls: ['data.app_version.url'],
});
