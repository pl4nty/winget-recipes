export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheGoddessInari',
		repo: 'hamsket',
	},
	urls: [
		'https://github.com/TheGoddessInari/hamsket/releases/download/{github.rawTag}/Hamsket.Setup.{version}.exe',
	],
});
