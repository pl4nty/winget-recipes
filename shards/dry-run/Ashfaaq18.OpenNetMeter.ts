export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ashfaaq18',
		repo: 'OpenNetMeter',
	},
	urls: [
		'https://github.com/Ashfaaq18/OpenNetMeter/releases/download/v{version}/OpenNetMeter-{version}.msi',
	],
});
