export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AiursoftWeb',
		repo: 'Kahla',
	},
	urls: [
		'https://github.com/AiursoftWeb/Kahla/releases/download/{github.rawTag}/Kahla.Setup.{version}.exe',
	],
});
