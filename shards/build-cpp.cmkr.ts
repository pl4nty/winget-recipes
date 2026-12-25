export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'build-cpp',
		repo: 'cmkr',
	},
	urls: ['https://github.com/build-cpp/cmkr/releases/download/{github.rawTag}/cmkr-windows.zip'],
});
