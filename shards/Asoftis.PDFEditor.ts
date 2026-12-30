export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.asoftis.eu/en/pdf-editor/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.asoftis.cz/download/AsoftisPdfEditorSetup-{version}.exe'],
});
