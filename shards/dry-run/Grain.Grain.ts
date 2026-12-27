export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grain-lang',
		repo: 'grain',
		method: 'api-list',
		tagRegex: /^grain-v(?=\d)/,
		perPage: 100,
	},
	urls: ['https://github.com/grain-lang/grain/releases/download/{github.rawTag}/grain-win-x64.zip'],
});
