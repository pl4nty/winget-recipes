export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QuentinGruber',
		repo: 'stay-hydrated',
	},
	urls: [
		'https://github.com/QuentinGruber/stay-hydrated/releases/download/{github.rawTag}/stay-hydrated.Setup.{version}.exe',
	],
});
