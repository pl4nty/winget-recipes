export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cytoscape',
		repo: 'cytoscape',
	},
	urls: [
		'https://github.com/cytoscape/cytoscape/releases/download/{github.rawTag}/Cytoscape_3_10_5_windows_64bit.exe',
	],
});
