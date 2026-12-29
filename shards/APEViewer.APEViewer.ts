export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'm1keyc',
		repo: 'apeviewer',
	},
	urls: [
		'https://github.com/m1keyc/apeviewer/releases/download/v{version}/APEViewerSetup.exe',
	],
});
