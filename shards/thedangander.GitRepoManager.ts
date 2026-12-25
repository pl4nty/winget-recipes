export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thedangander',
		repo: 'Git-Repo-Manager',
	},
	urls: [
		'https://github.com/thedangander/Git-Repo-Manager/releases/download/v{version}/GitRepoManager-win-x64.zip',
	],
});
