export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cnr-isti-vclab',
		repo: 'meshlab',
		tagRegex: /^MeshLab-/,
	},
	urls: [
		'https://github.com/cnr-isti-vclab/meshlab/releases/download/{github.rawTag}/MeshLab{version}-windows_x86_64.exe',
	],
});
