export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/batch-video-upscaler/',
		regex: /<span class="notranslate">Batch Video Upscaler (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/batch-video-upscaler.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/batch-video-upscaler-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/batch-video-upscaler/',
	},
});
