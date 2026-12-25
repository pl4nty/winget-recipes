export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tgspn',
		repo: 'kaniff',
	},
	urls: [
		'https://github.com/tgspn/kaniff/releases/download/{github.rawTag}/kaniff-{version}-win-x64.zip',
	],
});
