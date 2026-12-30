export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/cpu-monitor-gadget/',
		regex: /<span class="notranslate">CPU Monitor Gadget (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/cpu-monitor-gadget.exe',
		'https://files.vovsoft.com/cpu-monitor-gadget-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/cpu-monitor-gadget/',
	},
});
