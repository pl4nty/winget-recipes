export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pouriyajamshidi',
		repo: 'tcping',
	},
	urls: [
		'https://github.com/pouriyajamshidi/tcping/releases/download/{github.rawTag}/tcping-windows-arm64-static.zip',
		'https://github.com/pouriyajamshidi/tcping/releases/download/{github.rawTag}/tcping-windows-amd64-static.zip',
	],
});
