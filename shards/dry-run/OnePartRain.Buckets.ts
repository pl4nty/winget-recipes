export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'buckets',
		repo: 'application',
	},
	urls: [
		'https://github.com/buckets/application/releases/download/v{version}/Buckets-Setup-{version}.exe',
	],
});
