export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DarrosHere',
		repo: 'KikuTune',
	},
	urls: [
		'https://github.com/DarrosHere/KikuTune/releases/download/v{version}/KikuTuneBridgeSetup-{version}.exe',
	],
});
