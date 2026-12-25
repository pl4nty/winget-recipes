export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'Tokenizer',
	},
	urls: ['https://github.com/microsoft/Tokenizer/releases/download/v{version}/Tokenizer.zip'],
});
