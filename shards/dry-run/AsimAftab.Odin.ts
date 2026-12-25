export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AsimAftab',
		repo: 'Project-Odin',
	},
	urls: ['https://github.com/AsimAftab/Project-Odin/releases/download/v{version}/odin.exe'],
});
