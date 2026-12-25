export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XxDoomsdayxX',
		repo: 'GitPulse',
	},
	urls: [
		'https://github.com/XxDoomsdayxX/GitPulse/releases/download/v{version}/GitPulse-Setup-{version}.exe',
	],
});
