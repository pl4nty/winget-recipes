export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bryancandi',
		repo: 'WinGet-Releases',
		tagRegex: /^BandwidthCalculator\-/,
	},
	urls: [
		'https://github.com/bryancandi/WinGet-Releases/releases/download/{github.rawTag}/BandwidthCalculatorInstaller.msi',
	],
});
