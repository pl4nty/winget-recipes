export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/disk-monitor-gadget/',
		regex: /<span class="notranslate">Disk Monitor Gadget (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/disk-monitor-gadget.exe',
		'https://files.vovsoft.com/disk-monitor-gadget-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/disk-monitor-gadget/',
	},
});
