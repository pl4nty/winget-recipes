export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prof18',
		repo: 'feed-flow',
		tagRegex: /-all$/,
	},
	urls: [
		'https://github.com/prof18/feed-flow/releases/download/{github.rawTag}/FeedFlow-{version}.msi',
	],
});
