export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://update-server.micloud.xiaomi.net/api/v1/releases',
		path: 'data.version',
	},
	urls: [
		'https://fds-cnbj1-mcfe-cdn.micloud.xiaomi.net/archive/download/full-release/win32/x64/XiaomiCloud-{version}.exe',
	],
});
