export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sblantipodi',
		repo: 'firefly_luciferin',
	},
	urls: [
		'https://github.com/sblantipodi/firefly_luciferin/releases/download/v{version}/FireflyLuciferinSetup.exe',
	],
});
