export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'conversejs',
		repo: 'converse-desktop',
	},
	urls: [
		'https://github.com/conversejs/converse-desktop/releases/download/{github.rawTag}/Converse.Desktop.Setup.{version}.exe',
	],
});
