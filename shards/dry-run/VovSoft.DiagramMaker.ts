export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/diagram-maker/',
		regex: /<span class="notranslate">Diagram Maker (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/diagram-maker.exe',
		'https://files.vovsoft.com/diagram-maker-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/diagram-maker/',
	},
});
