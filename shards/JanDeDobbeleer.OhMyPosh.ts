export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JanDeDobbeleer',
		repo: 'oh-my-posh',
	},
	urls: [
		'https://github.com/JanDeDobbeleer/oh-my-posh/releases/download/{github.rawTag}/install-arm64.msix',
		'https://github.com/JanDeDobbeleer/oh-my-posh/releases/download/{github.rawTag}/install-x64.msix',
	],
});
