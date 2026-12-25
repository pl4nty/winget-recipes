export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.regsofts.com/free_registry_repair/fwrrhistory.htm',
		regex: /v(\d+(?:\.\d+)+) - \d\d\d\d\.\d\d/i,
	},
	urls: ['https://www.regsofts.com/download/RegpairSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.regsofts.com/free_registry_repair/fwrrhistory.htm',
	},
});
