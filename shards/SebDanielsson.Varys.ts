export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sebdanielsson',
		repo: 'varys',
	},
	urls: [
		'https://github.com/sebdanielsson/varys/releases/download/{github.rawTag}/Varys-{github.rawTag}-win-x64.msi',
	],
});
