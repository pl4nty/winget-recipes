export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gsmitheidw',
		repo: 'iotop-w',
	},
	urls: ['https://github.com/gsmitheidw/iotop-w/releases/download/{github.rawTag}/iotop-w.exe'],
});
