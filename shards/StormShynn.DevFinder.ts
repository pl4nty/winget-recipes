export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StormShynn',
		repo: 'devfinder-releases',
	},
	urls: [
		'https://github.com/StormShynn/devfinder-releases/releases/download/v{version}/DevFinder-Setup-{version}.exe',
	],
});
