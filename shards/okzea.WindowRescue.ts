export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'okzea',
		repo: 'window-rescue',
	},
	urls: [
		'https://github.com/okzea/window-rescue/releases/download/v{version}/WindowRescue.exe',
	],
});
