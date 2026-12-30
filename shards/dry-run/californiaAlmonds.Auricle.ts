export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'californiaAlmonds',
		repo: 'auricle',
	},
	urls: [
		'https://github.com/californiaAlmonds/auricle/releases/download/{github.rawTag}/auricle-{version}-setup.exe',
	],
});
