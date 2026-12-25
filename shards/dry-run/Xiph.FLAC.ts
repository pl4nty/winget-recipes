export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiph',
		repo: 'flac',
	},
	urls: ['https://github.com/xiph/flac/releases/download/{version}/flac-{version}-win.zip'],
});
