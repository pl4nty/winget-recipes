export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AerialWindows',
		repo: 'Aerial',
	},
	urls: [
		'https://github.com/AerialWindows/Aerial/releases/download/v{version}/Aerial-Setup.exe',
	],
});
