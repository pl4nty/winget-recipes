export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'juan7732',
		repo: 'ergo',
	},
	urls: [
		'https://github.com/juan7732/ergo/releases/download/v{version}/ergo_{version}_windows_arm64.zip',
		'https://github.com/juan7732/ergo/releases/download/v{version}/ergo_{version}_windows_amd64.zip',
	],
});
