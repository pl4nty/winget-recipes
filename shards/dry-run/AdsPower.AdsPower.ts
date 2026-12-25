export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.adspower.net/client/sys-client-version/get-latest-version?system=com_win64',
		path: 'data.version',
	},
	urls: [
		'https://version-v2.adspower.net/software/win32-global/{version}/AdsPower-Global-{version}-x86.exe',
		'data.url',
	],
});
