export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jobfinderbyivan',
		repo: 'WageTracker',
	},
	urls: [
		'https://github.com/jobfinderbyivan/WageTracker/releases/download/v{version}/WageTracker-{version}-windows-x64.exe',
	],
});
