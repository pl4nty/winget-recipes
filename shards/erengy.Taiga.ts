export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erengy',
		repo: 'taiga',
	},
	urls: [
		'https://github.com/erengy/taiga/releases/download/{github.rawTag}/TaigaSetup_{version}.exe',
	],
});
