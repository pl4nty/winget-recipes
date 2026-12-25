export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alex37529',
		repo: 'voxspica',
	},
	urls: [
		'https://github.com/alex37529/voxspica/releases/download/{github.rawTag}/VoxSpica-{version}-win64.zip',
	],
});
