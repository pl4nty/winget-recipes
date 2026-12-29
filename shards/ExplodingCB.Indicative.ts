export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ExplodingCB',
		repo: 'indicative',
	},
	urls: [
		'https://github.com/ExplodingCB/indicative/releases/download/v{version}/indicative-setup-{version}.exe',
	],
});
