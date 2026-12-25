export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zophiezlan',
		repo: 'sticker',
	},
	urls: [
		'https://github.com/zophiezlan/sticker/releases/download/v{version}/StickerSetup-{version}.exe',
	],
});
