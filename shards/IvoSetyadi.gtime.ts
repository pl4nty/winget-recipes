export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ivosetyadi',
		repo: 'gnutime',
	},
	urls: ['https://github.com/ivosetyadi/gnutime/releases/download/{github.rawTag}/gtime.exe'],
});
