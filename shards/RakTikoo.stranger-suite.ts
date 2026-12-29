export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'stranger-suite',
	},
	urls: [
		'https://github.com/RakTikoo/stranger-suite/releases/download/v{version}/fresh-eyes.exe',
	],
});
