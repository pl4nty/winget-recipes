export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ietdview-online.rohde-schwarz.com/',
		regex: /href="\/downloads\/R&amp;S® IETDView Autark Bw (\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		'https://ietdview-online.rohde-schwarz.com/downloads/R%26S%C2%AE%20IETDView%20Autark%20Bw%20{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://ietdview-online.rohde-schwarz.com/downloads/IETDView%20Autark%20Bw%20-%20Release%20Notes%20-%20English.pdf?v={version}',
	},
});
