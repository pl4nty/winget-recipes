export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/auto-change-screensavers/',
		regex: /<span class="notranslate">Auto Change Screensavers (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/auto-change-screensavers.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/auto-change-screensavers-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/auto-change-screensavers/',
	},
});
