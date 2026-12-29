export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nirlotan',
		repo: 'GlideDeck',
	},
	urls: [
		'https://github.com/nirlotan/GlideDeck/releases/download/v{version}/GlideDeck-{version}-x64.msi',
	],
});
