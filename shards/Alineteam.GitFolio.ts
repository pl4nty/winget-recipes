export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alineteam-Inc',
		repo: 'GitFolio-APP',
	},
	urls: [
		'https://github.com/Alineteam-Inc/GitFolio-APP/releases/download/v{version}/GitFolio_windows_x64-setup.exe',
	],
});
