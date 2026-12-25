export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.wut.de/e-00111-11-inus-000.php',
		regex: /e-00111-ww-swww-\d+\.exe" title="Download WuTility v(\d+\.\d+)"/i,
	},
	urls: [
		'https://www.wut.de/download/tools/e-00111-ww-swde-{version|.|}.msi',
		'https://www.wut.de/download/tools/e-00111-ww-swus-{version|.|}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.wut.de/e-00111-11-inus-000.php',
	},
});
