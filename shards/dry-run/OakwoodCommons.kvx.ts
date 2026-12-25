export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oakwood-commons',
		repo: 'kvx',
	},
	urls: [
		'https://github.com/oakwood-commons/kvx/releases/download/v{version}/kvx_{version}_Windows_arm64.zip',
		'https://github.com/oakwood-commons/kvx/releases/download/v{version}/kvx_{version}_Windows_x86_64.zip',
	],
});
