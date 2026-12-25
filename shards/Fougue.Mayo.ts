export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fougue',
		repo: 'mayo',
	},
	urls: [
		'https://github.com/fougue/mayo/releases/download/{github.rawTag}/Mayo-{version}-win64-installer.exe',
	],
});
