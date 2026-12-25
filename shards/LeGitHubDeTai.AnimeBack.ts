export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LeGitHubDeTai',
		repo: 'AnimeBack',
	},
	urls: [
		'https://github.com/LeGitHubDeTai/AnimeBack/releases/download/{github.rawTag}/AnimeBack.Setup.{version}.exe',
	],
});
