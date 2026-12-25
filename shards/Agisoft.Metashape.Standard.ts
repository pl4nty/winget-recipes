export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.agisoft.com/downloads/installer/',
		regex: /download\.agisoft\.com\/metashape_(\d+_\d+_\d+)_x64\.msi/i,
	},
	version: '{version|_|.}',
	urls: [
		'https://download.agisoft.com/metashape_{version}_x64.msi',
		'https://download.agisoft.com/metashape_{version}_x86.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.agisoft.com/pdf/metashape_changelog.pdf',
	},
});
