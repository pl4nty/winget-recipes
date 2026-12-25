export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cinchoo',
		repo: 'ChoEazyCopy',
	},
	urls: [
		'https://github.com/Cinchoo/ChoEazyCopy/releases/download/{github.rawTag}/ChoEazyCopy.zip',
	],
});
