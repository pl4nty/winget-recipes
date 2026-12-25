export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.rfspace.com/RFSPACE/SpectraVue.html',
		regex: /SpectraVue version (\d+\.\d+) Download/i,
	},
	urls: ['http://www.rfspace.com/files/SpectraVueSetup{version|.|}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'http://www.rfspace.com/RFSPACE/SpectraVue.html',
	},
});
