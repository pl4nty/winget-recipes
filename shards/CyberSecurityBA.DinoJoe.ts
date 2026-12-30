export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'freedole',
		repo: 'dino-joe',
	},
	urls: [
		'https://github.com/freedole/dino-joe/releases/download/v{version}/DinoJoe-v{version}.zip',
	],
});
