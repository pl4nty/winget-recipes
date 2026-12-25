export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'okixk',
		repo: 'forcey',
	},
	urls: ['https://github.com/okixk/forcey/releases/download/v{version}/forcey-windows-x64.zip'],
});
