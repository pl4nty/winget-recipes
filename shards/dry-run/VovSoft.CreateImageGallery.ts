export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/create-image-gallery/',
		regex: /<span class="notranslate">Create Image Gallery (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/create-image-gallery.exe',
		'https://files.vovsoft.com/create-image-gallery-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/create-image-gallery/',
	},
});
