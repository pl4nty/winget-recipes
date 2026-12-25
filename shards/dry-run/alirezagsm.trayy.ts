export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alirezagsm',
		repo: 'Trayy-Windows',
	},
	urls: ['https://github.com/alirezagsm/Trayy-Windows/releases/download/v{version}/Trayy.zip'],
});
