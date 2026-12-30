export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/health-break-reminder/',
		regex: /<span class="notranslate">Health Break Reminder (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/health-break-reminder.exe',
		'https://files.vovsoft.com/health-break-reminder-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/health-break-reminder/',
	},
});
