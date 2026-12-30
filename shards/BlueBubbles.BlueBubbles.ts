export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BlueBubblesApp',
		repo: 'bluebubbles-app',
		method: 'api-sort',
		tagRegex: /\+(?:desktop\.)?\d+$/,
	},
	urls: [
		'https://github.com/BlueBubblesApp/bluebubbles-app/releases/download/{github.rawTag}/bluebubbles_installer.exe',
	],
});
