export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dramxx',
		repo: 'dMeter',
	},
	urls: [
		'https://github.com/dramxx/dMeter/releases/download/{github.rawTag}/dmeter-{version}-windows-x64.zip',
	],
});
