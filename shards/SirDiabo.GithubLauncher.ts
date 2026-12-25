export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SirDiabo',
		repo: 'GithubLauncher',
	},
	urls: [
		'https://github.com/SirDiabo/GithubLauncher/releases/download/v{version}/GitHubLauncher-v{version}-Windows.zip',
	],
});
