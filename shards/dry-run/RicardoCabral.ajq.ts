export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ricardocabral',
		repo: 'ajq',
	},
	urls: [
		'https://github.com/ricardocabral/ajq/releases/download/v{version}/ajq_{version}_Windows_x86_64.zip',
	],
});
