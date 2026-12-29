export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saraansx',
		repo: 'Koe',
	},
	urls: [
		'https://github.com/saraansx/Koe/releases/download/v{version}/Lune-Setup-{version}.exe',
	],
});
