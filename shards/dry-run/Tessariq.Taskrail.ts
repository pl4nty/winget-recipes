export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tessariq',
		repo: 'taskrail',
	},
	urls: [
		'https://github.com/tessariq/taskrail/releases/download/v{version}/taskrail_{version}_windows_arm64.zip',
		'https://github.com/tessariq/taskrail/releases/download/v{version}/taskrail_{version}_windows_amd64.zip',
	],
});
