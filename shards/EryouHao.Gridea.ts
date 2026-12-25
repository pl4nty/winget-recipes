export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getgridea',
		repo: 'gridea',
	},
	urls: [
		'https://github.com/getgridea/gridea/releases/download/{github.rawTag}/Gridea.Setup.{version}.exe',
	],
});
