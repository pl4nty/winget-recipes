export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cookieboty',
		repo: 'nomi',
	},
	urls: [
		'https://github.com/Cookieboty/nomi/releases/download/v{version}/Nomi-Setup-{version}.exe',
	],
});
