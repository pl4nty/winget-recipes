export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ietdview-online.rohde-schwarz.com/',
		regex: /href="\/downloads\/R&amp;S® IETDView Publish (\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		'https://ietdview-online.rohde-schwarz.com/downloads/R%26S%C2%AE%20IETDView%20Publish%20{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://ietdview-online.rohde-schwarz.com/downloads/IETDView%20Autark%20-%20Release%20Notes%20-%20English.pdf?v={version}',
	},
});
