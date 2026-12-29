export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snaketech-tu',
		repo: 'hdrshot',
	},
	urls: [
		'https://github.com/snaketech-tu/hdrshot/releases/download/v{version}/hdrshot-cli.exe',
	],
});
