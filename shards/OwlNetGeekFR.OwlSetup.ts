export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OwlNetGeekFR',
		repo: 'OwlSetup',
	},
	urls: [
		'https://github.com/OwlNetGeekFR/OwlSetup/releases/download/{github.rawTag}/OwlSetup-Setup.exe',
	],
});
