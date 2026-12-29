export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'the1812',
		repo: 'Touhou-Tagger',
	},
	urls: [
		'https://github.com/the1812/Touhou-Tagger/releases/download/v{version}/TouhouTagger.exe',
	],
});
