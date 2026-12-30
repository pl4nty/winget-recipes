export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/ai-automator/',
		regex: /<span class="notranslate">AI Automator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/ai-automator.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/ai-automator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/ai-automator/',
	},
});
