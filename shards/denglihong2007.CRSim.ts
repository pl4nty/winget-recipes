export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'denglihong2007',
		repo: 'CRSim',
	},
	urls: [
		'https://github.com/denglihong2007/CRSim/releases/download/{github.rawTag}/CRSim-release-{version}.zip',
	],
});
