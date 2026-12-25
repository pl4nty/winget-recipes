export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Zettlr',
		repo: 'Zettlr',
	},
	urls: ['https://github.com/Zettlr/Zettlr/releases/download/v{version}/Zettlr-{version}-x64.exe'],
});
