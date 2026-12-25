export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.analogway.com/products/aw-edid-editor',
		regex: /aw_edid_editor_v(?<version>\d+(?:_\d+)+)_windows\.zip/i,
	},
	version: '{version|_|.}',
	urls: [
		'https://dwn01.analogway.com/Site+Internet/Software/AW+EDID+Editor/Software/Setup+Application/aw_edid_editor_v{version|.|_}_windows.zip',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://dwn01.analogway.com/Site+Internet/Software/AW+EDID+Editor/Software/Release+Note/aw_edideditor_release_note_{version|.|_}.pdf',
	},
});
