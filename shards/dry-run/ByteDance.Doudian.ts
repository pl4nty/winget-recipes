export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://tron.jiyunhudong.com/api/sdk/check_update?pid=7005992474254514440&branch=master&buildId=&uid=',
		path: 'data.manifest.win32.version',
	},
	urls: ['data.manifest.win32.extra.downloadUrlX64'],
});
