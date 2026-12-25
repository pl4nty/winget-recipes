export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dillonkearns',
		repo: 'mobster',
	},
	urls: [
		'https://github.com/dillonkearns/mobster/releases/download/{github.rawTag}/Mobster-Setup-{version}.exe',
	],
});
