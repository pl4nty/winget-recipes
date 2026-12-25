export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DevMando',
		repo: 'MandoCode.Desktop',
	},
	urls: [
		'https://github.com/DevMando/MandoCode.Desktop/releases/download/{github.rawTag}/MandoCode.Desktop-v{version}-win-x64.zip',
	],
});
