export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'p7s-universal-viewer',
	},
	urls: [
		'https://github.com/AlinTibi/p7s-universal-viewer/releases/download/v{version}/P7SViewer_Setup-v{version}.exe',
	],
});
