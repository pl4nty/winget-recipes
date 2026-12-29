export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiaojunyang0805',
		repo: 'Yang-MarkD',
	},
	urls: [
		'https://github.com/xiaojunyang0805/Yang-MarkD/releases/download/v{version}/Yang-MarkD_{version}_x64_en-US.msi',
	],
});
