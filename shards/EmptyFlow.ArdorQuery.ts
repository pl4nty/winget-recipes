export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'trueromanus',
		repo: 'ArdorQuery',
	},
	urls: [
		'https://github.com/trueromanus/ArdorQuery/releases/download/{github.rawTag}/ArdorQuery.msi',
	],
});
