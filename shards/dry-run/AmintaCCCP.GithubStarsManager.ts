export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmintaCCCP',
		repo: 'GithubStarsManager',
	},
	urls: [
		'https://github.com/AmintaCCCP/GithubStarsManager/releases/download/v{version}/GitHub.Stars.Manager.Setup.{version}.exe',
	],
});
