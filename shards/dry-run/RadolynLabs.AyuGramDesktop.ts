export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AyuGram',
		repo: 'AyuGramDesktop',
	},
	urls: ['https://github.com/AyuGram/AyuGramDesktop/releases/download/v{version}/AyuGram.zip'],
});
