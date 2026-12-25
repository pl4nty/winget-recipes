export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Venipa',
		repo: 'ytmdesktop2',
	},
	urls: [
		'https://github.com/Venipa/ytmdesktop2/releases/download/v{version}/YouTube-Music-for-Desktop-{version}-setup.exe',
	],
});
