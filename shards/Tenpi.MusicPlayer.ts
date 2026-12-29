export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebytes',
		repo: 'Tune-Player',
	},
	urls: [
		'https://github.com/Moebytes/Tune-Player/releases/download/v{version}/Music-Player-Setup-{version}.exe',
	],
});
