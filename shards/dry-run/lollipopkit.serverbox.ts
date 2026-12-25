export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lollipopkit',
		repo: 'flutter_server_box',
		method: 'api-list',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/lollipopkit/flutter_server_box/releases/download/v{version}/ServerBox_v{version}_windows_amd64.exe',
	],
});
