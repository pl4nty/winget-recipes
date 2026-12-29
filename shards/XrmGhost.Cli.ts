export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xrmghost',
		repo: 'xrmghost',
	},
	urls: [
		'https://github.com/xrmghost/xrmghost/releases/download/v{version}/xrmghost-cli-{version}-full.zip',
	],
});
