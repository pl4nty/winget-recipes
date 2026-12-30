export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'optimizely',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/optimizely/desktop/releases/download/v{version}/Optimizely.Setup.{version}.exe',
	],
});
