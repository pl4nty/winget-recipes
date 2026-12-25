export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Octonove',
		repo: 'capturastudio',
	},
	urls: [
		'https://github.com/Octonove/capturastudio/releases/download/v{version}/CapturaStudio-Setup.exe',
	],
});
