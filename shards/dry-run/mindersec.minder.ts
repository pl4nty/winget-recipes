export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mindersec',
		repo: 'minder',
	},
	urls: [
		'https://github.com/mindersec/minder/releases/download/v{version}/minder_{version}_windows_arm64.zip',
		'https://github.com/mindersec/minder/releases/download/v{version}/minder_{version}_windows_amd64.zip',
	],
});
