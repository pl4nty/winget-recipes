export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ebkr',
		repo: 'r2modmanPlus',
	},
	urls: [
		'https://github.com/ebkr/r2modmanPlus/releases/download/v{version}/r2modman-Setup-{version}.exe',
	],
});
