export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tig',
		repo: 'mcec',
	},
	urls: ['https://github.com/tig/mcec/releases/download/v{version}/mcec.Setup.exe'],
});
