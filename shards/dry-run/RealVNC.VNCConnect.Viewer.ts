export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://help.realvnc.com/api/v2/help_center/en-us/sections/35761686621853/articles.json?per_page=100&sort_by=created_at&sort_order=desc',
		regex: /"title":"RealVNC Viewer (?:[\d.]+ ?\/ ?)?(\d+(?:\.\d+)+)"/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://downloads.realvnc.com/download/file/realvnc-connect-viewer/RealVNC-Connect-Viewer-{version}-Windows.msi.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
