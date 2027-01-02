export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://tron.jiyunhudong.com/api/sdk/check_update?pid=7122772962347849988&branch=master&buildId=&uid=',
		path: 'data.manifest.linux.version',
	},
	urls: [
		'data.manifest.win32.urls.0.path.ia32',
		'data.manifest.win32.urls.0.path.x64',
		'data.manifest.win32.urls.1.path.ia32',
		'data.manifest.win32.urls.1.path.x64',
	],
});
