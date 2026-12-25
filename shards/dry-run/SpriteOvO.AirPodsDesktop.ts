export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SpriteOvO',
		repo: 'AirPodsDesktop',
	},
	urls: [
		'https://github.com/SpriteOvO/AirPodsDesktop/releases/download/v{version}/AirPodsDesktop-{version}-win64.exe',
	],
});
