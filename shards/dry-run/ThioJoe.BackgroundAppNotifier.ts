export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThioJoe',
		repo: 'Thio-Background-App-Notifier',
	},
	urls: [
		'https://github.com/ThioJoe/Thio-Background-App-Notifier/releases/download/v{version}/Thio-Background-App-Notifier_Installer_{version}.msi',
	],
});
