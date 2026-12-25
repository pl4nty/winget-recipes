export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tomasbruckner',
		repo: 'dbc',
	},
	urls: ['https://github.com/tomasbruckner/dbc/releases/download/v{version}/dbc-win-Setup.exe'],
});
