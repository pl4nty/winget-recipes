export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itsnateai',
		repo: 'CaplockNumlock',
	},
	urls: [
		'https://github.com/itsnateai/CaplockNumlock/releases/download/v{version}/CapsNumTray.exe',
	],
});
