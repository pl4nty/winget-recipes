export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'riadul',
		repo: 'jungle-hero-sajid-download',
	},
	urls: [
		'https://github.com/riadul/jungle-hero-sajid-download/releases/download/v{version}/JungleHeroSajid-Setup-{version}-x64.exe',
	],
});
