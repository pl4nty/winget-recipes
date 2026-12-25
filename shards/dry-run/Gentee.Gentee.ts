export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gentee',
		repo: 'gentee',
	},
	urls: [
		'https://github.com/gentee/gentee/releases/download/v{version}/gentee-{version}-windows-386.zip',
		'https://github.com/gentee/gentee/releases/download/v{version}/gentee-{version}-windows-amd64.zip',
	],
});
