export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'haxllo',
		repo: 'partboot',
	},
	urls: ['https://github.com/haxllo/partboot/releases/download/{github.rawTag}/partboot.exe'],
});
