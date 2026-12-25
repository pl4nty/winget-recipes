export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'forkgram',
		repo: 'tdesktop',
	},
	urls: ['https://github.com/forkgram/tdesktop/releases/download/v{version}/Telegram.zip'],
});
