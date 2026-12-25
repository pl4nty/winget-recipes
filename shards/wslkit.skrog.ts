export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wslkit',
		repo: 'skrog',
	},
	urls: [
		'https://github.com/wslkit/skrog/releases/download/v{version}/skrog_{version}_windows_amd64.zip',
		'https://github.com/wslkit/skrog/releases/download/v{version}/skrog_{version}_windows_arm64.zip',
	],
});
