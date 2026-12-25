export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.exemsi.com/download/',
		regex: /MSI_Wrapper_(?<version>\d+_\d+_\d+_\d+)\.msi/i,
	},
	version: '{version|_|.}',
	urls: ['https://www.exemsi.com/downloads/msi_wrapper/MSI_Wrapper_{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.exemsi.com/version-history/',
	},
});
