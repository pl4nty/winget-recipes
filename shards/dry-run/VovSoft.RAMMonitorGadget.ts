export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/ram-monitor-gadget/',
		regex: /<span class="notranslate">RAM Monitor Gadget (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/ram-monitor-gadget.exe',
		'https://files.vovsoft.com/ram-monitor-gadget-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/ram-monitor-gadget/',
	},
});
