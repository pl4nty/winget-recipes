const site = 'https://ietdview-online.rohde-schwarz.com';

const ietdView = (edition: string, notes = edition) =>
	defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `${site}/`,
			regex: new RegExp(
				`href="/downloads/R&amp;S® IETDView ${edition} (\\d+(?:\\.\\d+)+)\\.exe"`,
				'i',
			),
		},
		urls: [
			`${site}/downloads/R%26S%C2%AE%20IETDView%20${encodeURIComponent(edition)}%20{version}.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: `${site}/downloads/IETDView%20${encodeURIComponent(notes)}%20-%20Release%20Notes%20-%20English.pdf?v={version}`,
		},
	});

export default {
	'Rohde&Schwarz.SDC.IETDViewAutark': ietdView('Autark'),
	'Rohde&Schwarz.SDC.IETDViewAutarkBw': ietdView('Autark Bw'),
	// Publish has no release notes of its own.
	'Rohde&Schwarz.SDC.IETDViewPublish': ietdView('Publish', 'Autark'),
};
