export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hyeon1035298',
		repo: 'Bloom',
	},
	urls: [
		'https://github.com/hyeon1035298/Bloom/releases/download/v{version}/BloomLauncher-win-Setup.exe',
	],
});
