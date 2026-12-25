export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fhanau',
		repo: 'Efficient-Compression-Tool',
	},
	urls: [
		'https://github.com/fhanau/Efficient-Compression-Tool/releases/download/{github.rawTag}/ect-{version}-win64.zip',
	],
});
