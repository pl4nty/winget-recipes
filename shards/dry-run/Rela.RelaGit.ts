export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'relagit',
		repo: 'relagit',
	},
	urls: ['https://github.com/relagit/relagit/releases/download/v{version}/RelaGit-win.exe'],
});
