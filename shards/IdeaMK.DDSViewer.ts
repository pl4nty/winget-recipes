export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ddsviewer.com/download.aspx',
		regex: /DDS Viewer (\d+(?:\.\d+)+)/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://ddsviewer.com/ddsviewersetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
