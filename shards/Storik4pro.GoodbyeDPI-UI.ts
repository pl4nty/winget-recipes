export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Storik4pro',
		repo: 'goodbyeDPI-UI',
	},
	urls: [
		'https://github.com/Storik4pro/goodbyeDPI-UI/releases/download/{github.rawTag}/installer.exe',
	],
});
