export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dream2023',
		repo: 'slide-browser',
	},
	urls: [
		'https://github.com/dream2023/slide-browser/releases/download/v{version}/slide-browser-setup.exe',
	],
});
