export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timeseriesadmin',
		repo: 'timeseriesadmin',
	},
	urls: [
		'https://github.com/timeseriesadmin/timeseriesadmin/releases/download/{github.rawTag}/TimeSeriesAdmin.exe',
	],
});
