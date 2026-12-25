export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'slohmaier',
		repo: 'StarTooth',
	},
	urls: [
		'https://github.com/slohmaier/StarTooth/releases/download/{version}/StarTooth-Setup-{version}.exe',
	],
});
