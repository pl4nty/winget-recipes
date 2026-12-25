export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evb0110',
		repo: 'evb-player',
	},
	urls: [
		'https://github.com/evb0110/evb-player/releases/download/{github.rawTag}/EVB-Player-{version}-x64-setup.exe',
	],
});
