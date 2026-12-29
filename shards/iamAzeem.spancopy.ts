export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iamazeem',
		repo: 'spancopy',
	},
	urls: [
		'https://github.com/iamazeem/spancopy/releases/download/v{version}/spancopy-{version}-amd64-windows.zip',
	],
});
