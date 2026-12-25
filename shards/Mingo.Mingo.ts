export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mingo-app',
		repo: 'mingo',
	},
	urls: [
		'https://github.com/mingo-app/mingo/releases/download/{github.rawTag}/Mingo-Setup-{version}.exe',
	],
});
