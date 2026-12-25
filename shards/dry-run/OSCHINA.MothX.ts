export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oschina',
		repo: 'mothx',
	},
	urls: [
		'https://github.com/oschina/mothx/releases/download/v{version}/mothx-{version}-windows-amd64.zip',
		'https://github.com/oschina/mothx/releases/download/v{version}/mothx-{version}-windows-arm64.zip',
	],
});
