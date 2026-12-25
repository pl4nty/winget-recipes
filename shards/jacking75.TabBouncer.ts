export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jacking75',
		repo: 'TabBouncer',
	},
	urls: [
		'https://github.com/jacking75/TabBouncer/releases/download/{github.rawTag}/TabBouncer-{github.rawTag}-win-x64-selfcontained.zip',
	],
});
