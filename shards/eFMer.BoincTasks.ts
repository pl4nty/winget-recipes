export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://efmer.com/boinctasks/download-boinctasks/',
		regex: /setup_32_64_boinc_tasks_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: [
		'https://efmer.eu/download/boinc/boinc_tasks/unified/setup_32_64_boinc_tasks_{version}.exe',
	],
});
