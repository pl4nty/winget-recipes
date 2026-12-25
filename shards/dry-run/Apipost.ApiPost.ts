export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://workspace.apipost.net/api/upgrade/check_update',
		method: 'post',
		body: {
			arch: 'x64',
		},
		path: 'data.version.latest_version',
	},
	urls: [
		'https://img.cdn.apipost.cn/dl/{version}/Apipost_win_ia32_{version}.exe',
		'https://img.cdn.apipost.cn/dl/{version}/Apipost_win_x64_{version}.exe',
	],
});
