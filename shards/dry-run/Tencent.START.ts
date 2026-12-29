export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.start.qq.com/cfg/get?biztypes=windows-update-info',
		regex: /(\d+(?:\.\d+)+)\/START-installer-v\d+(?:\.\d+)+\.exe/i,
	},
	urls: [
		'https://imgcdn.start.qq.com/cdn/win.client/installer/{version}/START-installer-v{version}.exe',
	],
});
