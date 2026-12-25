export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'afichet',
		repo: 'openexr-viewer',
	},
	urls: [
		'https://github.com/afichet/openexr-viewer/releases/download/{github.rawTag}/openexr-viewer-{version}-win64-install.exe',
	],
});
