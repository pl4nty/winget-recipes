export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gorecodecom',
		repo: 'goregraph',
	},
	urls: [
		'https://github.com/gorecodecom/goregraph/releases/download/v{version}/goregraph_Windows_x86_64.zip',
	],
});
