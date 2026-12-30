export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'archisvaze',
		repo: 'arcdlp',
	},
	urls: [
		'https://github.com/archisvaze/arcdlp/releases/download/v{version}/ArcDLP-Setup-{version}.exe',
	],
});
