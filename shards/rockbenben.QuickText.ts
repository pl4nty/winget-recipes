export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'QuickText',
	},
	urls: [
		'https://github.com/rockbenben/QuickText/releases/download/v{version}/QuickText-v{version}-win-x64.zip',
	],
});
