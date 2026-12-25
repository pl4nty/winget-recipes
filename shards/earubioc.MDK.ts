export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'earubioc',
		repo: 'mdk',
	},
	urls: ['https://github.com/earubioc/mdk/releases/download/v{version}/MDK-Setup-{version}.exe'],
});
