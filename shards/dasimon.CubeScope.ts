export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dasimon',
		repo: 'CubeScope',
	},
	urls: ['https://github.com/dasimon/CubeScope/releases/download/{github.rawTag}/cubescope.exe'],
});
