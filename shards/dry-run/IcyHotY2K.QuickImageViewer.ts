export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'icyhoty2k',
		repo: 'QuickImageViewer',
	},
	urls: [
		'https://github.com/icyhoty2k/QuickImageViewer/releases/download/v{version}/QuickImageViewer.exe',
	],
});
