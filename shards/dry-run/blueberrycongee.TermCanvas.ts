export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blueberrycongee',
		repo: 'termcanvas',
	},
	urls: [
		'https://github.com/blueberrycongee/termcanvas/releases/download/v{version}/TermCanvas-Setup-{version}.exe',
	],
});
