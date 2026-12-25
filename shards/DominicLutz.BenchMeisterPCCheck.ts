export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dominic-Lutz85',
		repo: 'benchmeister-pc-check',
	},
	urls: [
		'https://github.com/Dominic-Lutz85/benchmeister-pc-check/releases/download/{github.rawTag}/BenchMeister-PC-Check.exe',
	],
});
