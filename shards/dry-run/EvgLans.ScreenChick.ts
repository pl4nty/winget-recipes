export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EvgLans',
		repo: 'ScreenChick',
	},
	urls: [
		'https://github.com/EvgLans/ScreenChick/releases/download/v{version}/ScreenChick-Setup-{version}.exe',
	],
});
