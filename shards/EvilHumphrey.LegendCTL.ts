export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EvilHumphrey',
		repo: 'LegendCTL',
	},
	urls: [
		'https://github.com/EvilHumphrey/LegendCTL/releases/download/{github.rawTag}/ZDUltimateLegend-v{version}-Setup.exe',
	],
});
