export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Crazy8697',
		repo: 'PlaylistFlow',
	},
	urls: [
		'https://github.com/Crazy8697/PlaylistFlow/releases/download/v{version}/PlaylistFlow-Setup-{version}.exe',
	],
});
