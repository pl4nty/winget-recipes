export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ngvanlong19',
		repo: 'runmacro',
	},
	urls: [
		'https://github.com/ngvanlong19/runmacro/releases/download/v{version}/RunMacroSetup-{version}-x64.exe',
	],
});
