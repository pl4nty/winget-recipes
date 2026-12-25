export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Winbee',
		repo: 'cashcash-desktop',
	},
	urls: [
		'https://github.com/Winbee/cashcash-desktop/releases/download/{github.rawTag}/Cashcash.Setup.{version}.exe',
	],
});
