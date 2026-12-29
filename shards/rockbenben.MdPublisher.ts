export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'md-publisher',
	},
	urls: [
		'https://github.com/rockbenben/md-publisher/releases/download/v{version}/md-publisher-Setup-{version}.exe',
	],
});
