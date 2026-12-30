export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/video-manager/',
		regex: /<span class="notranslate">Video Manager (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/video-manager.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/video-manager-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/video-manager/',
	},
});
