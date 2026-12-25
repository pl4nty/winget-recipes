export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'contour-terminal',
		repo: 'contour',
	},
	urls: [
		'https://github.com/contour-terminal/contour/releases/download/{github.rawTag}/contour-{version}-win64.zip',
		'https://github.com/contour-terminal/contour/releases/download/{github.rawTag}/contour-{version}-win64.msi',
	],
});
