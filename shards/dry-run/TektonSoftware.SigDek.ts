export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tektonsoftware',
		repo: 'sigdek',
	},
	urls: [
		'https://github.com/tektonsoftware/sigdek/releases/download/v{version}/sigdek_{version}_windows_amd64.exe',
		'https://github.com/tektonsoftware/sigdek/releases/download/v{version}/sigdek_{version}_windows_arm64.exe',
	],
});
