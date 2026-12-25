export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eudaimov',
		repo: 'XilefMap',
	},
	urls: [
		'https://github.com/eudaimov/XilefMap/releases/download/{github.rawTag}/XilefMap.Setup.{version}.exe',
	],
});
