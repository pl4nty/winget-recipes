export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'BotFramework-Composer',
	},
	urls: [
		'https://github.com/microsoft/BotFramework-Composer/releases/download/v{version}/BotFramework-Composer-{version}-windows-setup.exe',
	],
});
