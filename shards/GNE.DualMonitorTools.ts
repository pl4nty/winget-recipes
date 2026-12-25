export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'dualmonitortool',
		file: 'DualMonitorTools-{version}.msi',
	},
	version: '{version}.0.0',
	urls: [
		'https://downloads.sourceforge.net/project/dualmonitortool/dualmonitortool/{version}/DualMonitorTools-{version}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://dualmonitortool.sourceforge.net/history.html',
	},
});
