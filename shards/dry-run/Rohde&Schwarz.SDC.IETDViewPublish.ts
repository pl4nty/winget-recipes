const site = 'https://ietdview-online.rohde-schwarz.com';

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: `${site}/`,
		regex: /href="\/downloads\/R&amp;S® IETDView Publish (\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [`${site}/downloads/R%26S%C2%AE%20IETDView%20Publish%20{version}.exe`],
	// Publish has no release notes of its own.
	releaseNotes: {
		releaseNotesUrl: `${site}/downloads/IETDView%20Autark%20-%20Release%20Notes%20-%20English.pdf?v={version}`,
	},
});
