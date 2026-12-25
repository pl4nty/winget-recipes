export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wanderlp',
		repo: 'mergemate',
	},
	urls: ['https://github.com/wanderlp/mergemate/releases/download/v{version}/MergeMate-Setup.exe'],
});
