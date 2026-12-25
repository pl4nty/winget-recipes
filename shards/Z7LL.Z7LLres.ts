export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Z7LL',
		repo: 'Z7LLres',
		tagRegex: /^V/,
	},
	urls: ['https://github.com/Z7LL/Z7LLres/releases/download/{github.rawTag}/Z7LLres.Setup.exe'],
});
