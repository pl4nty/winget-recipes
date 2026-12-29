export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'd2phap',
		repo: 'ImageGlass',
	},
	urls: [
		'https://github.com/d2phap/ImageGlass/releases/download/{version}/ImageGlass_{version}_win-x64.msix',
		'https://github.com/d2phap/ImageGlass/releases/download/{version}/ImageGlass_{version}_win-arm64.msix',
	],
});
