export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThinkWatchProject',
		repo: 'ThinkWatch-Lite',
	},
	urls: [
		'https://github.com/ThinkWatchProject/ThinkWatch-Lite/releases/download/v{version}/ThinkWatch-Lite-{version}-windows-x64-setup.exe',
		'https://github.com/ThinkWatchProject/ThinkWatch-Lite/releases/download/v{version}/ThinkWatch-Lite-{version}-windows-arm64-setup.exe',
	],
});
