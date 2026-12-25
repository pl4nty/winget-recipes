export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Riqqqque',
		repo: 'Flashback-Releases',
	},
	urls: [
		'https://github.com/Riqqqque/Flashback-Releases/releases/download/v{version}/Flashback-Setup-{version}.exe',
	],
});
