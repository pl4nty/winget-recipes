export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feugy',
		repo: 'melodie',
	},
	urls: [
		'https://github.com/feugy/melodie/releases/download/{github.rawTag}/melodie-setup-{version}.exe',
	],
});
