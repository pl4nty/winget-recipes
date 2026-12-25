export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'DHLabel',
	},
	urls: [
		'https://github.com/manfred-mueller/DHLabel/releases/download/v{version}/DHLabel-Setup-{version}.exe',
	],
});
