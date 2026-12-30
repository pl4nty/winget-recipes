export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sandover',
		repo: 'ergo',
	},
	urls: [
		'https://github.com/sandover/ergo/releases/download/v{version}/ergo_{version}_windows_amd64.zip',
		'https://github.com/sandover/ergo/releases/download/v{version}/ergo_{version}_windows_arm64.zip',
	],
});
