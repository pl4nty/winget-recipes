export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KallistoX',
		repo: 'replaycut',
	},
	urls: [
		'https://github.com/KallistoX/replaycut/releases/download/{github.rawTag}/replaycut-{version}-windows-x64.zip',
	],
});
