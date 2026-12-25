export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jisco',
		repo: 'LotOfThings',
	},
	urls: [
		'https://github.com/Jisco/LotOfThings/releases/download/{github.rawTag}/LoT.{version}.exe',
	],
});
