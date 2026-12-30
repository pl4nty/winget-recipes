export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hyperpuncher',
		repo: 'chough',
	},
	urls: [
		'https://github.com/hyperpuncher/chough/releases/download/{github.rawTag}/chough_v{version}_windows_x86_64.zip',
	],
});
