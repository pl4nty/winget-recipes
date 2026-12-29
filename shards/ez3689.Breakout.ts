export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ez3689',
		repo: 'breakout',
	},
	urls: [
		'https://github.com/ez3689/breakout/releases/download/{version}/Breakout-Setup.exe',
	],
});
