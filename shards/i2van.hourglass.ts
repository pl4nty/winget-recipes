export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'i2van',
		repo: 'hourglass',
	},
	urls: ['https://github.com/i2van/hourglass/releases/download/{version}/HourglassInstaller.exe'],
});
