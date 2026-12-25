export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'awaescher',
		repo: 'RepoZ',
	},
	urls: [
		'https://github.com/awaescher/RepoZ/releases/download/{github.rawTag}/RepoZ.{version}.Setup.exe',
	],
});
