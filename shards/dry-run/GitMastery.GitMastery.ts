export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'git-mastery',
		repo: 'app',
	},
	urls: ['https://github.com/git-mastery/app/releases/download/v{version}/gitmastery.exe'],
});
