export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'johnkerl',
		repo: 'miller',
	},
	urls: [
		'https://github.com/johnkerl/miller/releases/download/v{version}/miller-{version}-windows-386.zip',
		'https://github.com/johnkerl/miller/releases/download/v{version}/miller-{version}-windows-amd64.zip',
		'https://github.com/johnkerl/miller/releases/download/v{version}/miller-{version}-windows-arm64.zip',
	],
});
