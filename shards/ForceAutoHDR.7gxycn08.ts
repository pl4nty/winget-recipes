export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '7gxycn08',
		repo: 'ForceAutoHDR',
	},
	urls: [
		'https://github.com/7gxycn08/ForceAutoHDR/releases/download/{github.rawTag}/ForceAutoHDR-win64-setup.exe',
	],
});
