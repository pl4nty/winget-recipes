export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NoRiskClient',
		repo: 'noriskclient-launcher',
	},
	urls: [
		'https://github.com/NoRiskClient/noriskclient-launcher/releases/download/v{version}/NoRiskClient-Windows-setup.exe',
	],
});
