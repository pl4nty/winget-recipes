export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CosmicDNA',
		repo: 'screen-light',
	},
	urls: [
		'https://github.com/CosmicDNA/screen-light/releases/download/{github.rawTag}/ScreenLight-windows-x64.zip',
	],
});
