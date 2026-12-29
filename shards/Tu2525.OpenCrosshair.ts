export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tu2525',
		repo: 'OpenCrosshair',
	},
	urls: [
		'https://github.com/Tu2525/OpenCrosshair/releases/download/v{version}/OpenCrosshair-Setup.exe',
	],
});
