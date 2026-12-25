export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nshpiter',
		repo: 'Q-music',
	},
	urls: [
		'https://github.com/Nshpiter/Q-music/releases/download/v{version}/Q-music-v{version}-x64-Setup.exe',
	],
});
