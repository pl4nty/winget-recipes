export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'walterfr',
		repo: 'UltraStarKaraokeMaker',
	},
	urls: [
		'https://github.com/walterfr/UltraStarKaraokeMaker/releases/download/v{version}/USKMaker_{version}_x64-setup.exe',
	],
});
