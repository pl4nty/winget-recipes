export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mun1to',
		repo: 'TaskbarGroupsFluent',
	},
	urls: [
		'https://github.com/Mun1to/TaskbarGroupsFluent/releases/download/v{version}/TaskbarGroupsFluent-Setup.exe',
	],
});
