export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '7gxycn08',
		repo: 'WinGetCreateGui',
	},
	urls: [
		'https://github.com/7gxycn08/WinGetCreateGui/releases/download/{github.rawTag}/WinGetCreateGui-win64.zip',
	],
});
