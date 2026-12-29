export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'treealarm',
		repo: 'OnvifSim',
	},
	urls: [
		'https://github.com/treealarm/OnvifSim/releases/download/v{version}/OnvifSim-win-x64.msi',
	],
});
