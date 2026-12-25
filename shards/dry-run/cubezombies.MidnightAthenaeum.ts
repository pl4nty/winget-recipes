export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cubezombies',
		repo: 'MidnightAthenaeum',
	},
	urls: [
		'https://github.com/cubezombies/MidnightAthenaeum/releases/download/v{version}/MidnightAthenaeum-Setup-{version}.exe',
	],
});
