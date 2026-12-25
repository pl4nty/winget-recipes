export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'novaemx',
		repo: 'gitflow-helper',
	},
	urls: [
		'https://github.com/novaemx/gitflow-helper/releases/download/v{version}/gitflow-{version}-windows-amd64.zip',
	],
});
