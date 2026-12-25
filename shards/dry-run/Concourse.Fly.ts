export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'concourse',
		repo: 'concourse',
	},
	urls: [
		'https://github.com/concourse/concourse/releases/download/v{version}/fly-{version}-windows-amd64.zip',
	],
});
