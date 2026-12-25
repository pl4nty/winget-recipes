export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'akustikrausch',
		repo: 'FXChainPlayer-Releases',
	},
	urls: [
		'https://github.com/akustikrausch/FXChainPlayer-Releases/releases/download/{github.rawTag}/FXChainPlayer-Setup-{version}.exe',
	],
});
