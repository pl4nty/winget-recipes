export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'net-merge',
		repo: 'net-merge',
	},
	urls: [
		'https://github.com/net-merge/net-merge/releases/download/v{version}/net-merge-setup-{version}.exe',
	],
});
