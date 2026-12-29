export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XuruDragon',
		repo: 'XuruVOIP',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/XuruDragon/XuruVOIP/releases/download/{github.rawTag}/XuruVoipClient-win-x64.msi',
	],
});
