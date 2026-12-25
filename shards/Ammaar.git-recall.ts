export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmmaarBakshi',
		repo: 'git-recall',
	},
	urls: [
		'https://github.com/AmmaarBakshi/git-recall/releases/download/{github.rawTag}/git-recall.exe',
	],
});
