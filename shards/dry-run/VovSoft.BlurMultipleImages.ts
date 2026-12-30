export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/blur-multiple-images/',
		regex: /<span class="notranslate">Blur Multiple Images (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/blur-multiple-images.exe',
		'https://files.vovsoft.com/blur-multiple-images-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/blur-multiple-images/',
	},
});
