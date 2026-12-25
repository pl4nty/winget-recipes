export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.santesoft.com/win/sante-dicom-viewer-pro/download.html',
		regex: /sante_dicom_viewer_pro\.zip">\s*Version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_dicom_viewer_pro.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.santesoft.com/win/sante-dicom-viewer-pro/whats_new.html',
	},
});
