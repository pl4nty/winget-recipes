export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0x90d',
		repo: 'videoduplicatefinder',
	},
	urls: [
		'https://github.com/0x90d/videoduplicatefinder/releases/download/v{version}/CLI-win-x64.zip',
		'https://github.com/0x90d/videoduplicatefinder/releases/download/v{version}/CLI-win-arm64.zip',
	],
});
