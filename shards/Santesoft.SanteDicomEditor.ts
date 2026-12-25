export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.santesoft.com/win/sante-dicom-editor/download.html',
		regex: /sante_dicom_editor\.zip">\s*Version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_dicom_editor.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.santesoft.com/win/sante-dicom-editor/whats_new.html',
	},
});
