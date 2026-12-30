export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JanDeDobbeleer',
		repo: 'aliae',
	},
	urls: [
		'https://github.com/JanDeDobbeleer/aliae/releases/download/v{version}/install-x64.msix',
		'https://github.com/JanDeDobbeleer/aliae/releases/download/v{version}/install-arm64.msix',
	],
});
