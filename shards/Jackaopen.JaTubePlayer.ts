export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jackaopen',
		repo: 'JaTubePlayer',
	},
	urls: [
		'https://github.com/jackaopen/JaTubePlayer/releases/download/{github.rawTag}/JaTubePlayer-{version}-Setup.exe',
	],
});
