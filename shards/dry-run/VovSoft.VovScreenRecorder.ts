export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vov-screen-recorder/',
		regex: /<span class="notranslate">Vov Screen Recorder (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/vov-screen-recorder.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/vov-screen-recorder-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vov-screen-recorder/',
	},
});
