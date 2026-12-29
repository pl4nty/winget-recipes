export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_infobar.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.mitec.cz/files/InfoBar_Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mitec.cz/xml/app_infobar_vh.xml',
	},
	replace: true,
});
