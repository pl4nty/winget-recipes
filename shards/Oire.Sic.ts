export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Oire',
		repo: 'sic',
	},
	urls: [
		'https://github.com/Oire/sic/releases/download/{github.rawTag}/sic-{github.rawTag}-setup.exe',
	],
});
