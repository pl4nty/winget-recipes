export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.yeastar.com/linkus-download/',
		regex: /="version">V(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://image.yeastar.com/Yeastardownload/linkus_desktop_windows_msi_version.msi'],
});
