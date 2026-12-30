export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jkobierczynski',
		repo: 'FeroSSH',
	},
	urls: ['https://github.com/jkobierczynski/FeroSSH/releases/download/v{version}/ferossh.exe'],
});
