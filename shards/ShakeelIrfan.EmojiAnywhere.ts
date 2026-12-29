export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShakeelIrfan',
		repo: 'emoji-anywhere',
	},
	urls: [
		'https://github.com/ShakeelIrfan/emoji-anywhere/releases/download/v{version}/EmojiAnywhere-Setup.exe',
	],
});
