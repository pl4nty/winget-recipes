export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'advancedfx',
		repo: 'advancedfx',
	},
	urls: [
		'https://github.com/advancedfx/advancedfx/releases/download/{github.rawTag}/HLAE_Setup.exe',
	],
});
