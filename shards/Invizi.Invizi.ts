export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'invizi',
		repo: 'invizi',
	},
	urls: [
		'https://github.com/invizi/invizi/releases/download/{github.rawTag}/Invizi.Setup.{version}.exe',
	],
});
