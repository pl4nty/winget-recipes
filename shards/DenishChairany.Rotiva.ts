export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'uncrownedk1ng2812',
		repo: 'rotiva',
	},
	urls: [
		'https://github.com/uncrownedk1ng2812/rotiva/releases/download/v{version}/Rotiva-Setup-{version}.exe',
	],
});
