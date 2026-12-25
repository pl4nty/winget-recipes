export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NoirArchitects',
		repo: 'ncored-app',
	},
	urls: [
		'https://github.com/NoirArchitects/ncored-app/releases/download/v{version}/Ncored-Setup-{version}.exe',
	],
});
