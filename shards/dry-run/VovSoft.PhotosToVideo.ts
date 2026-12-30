export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/photos-to-video/',
		regex: /<span class="notranslate">Photos to Video (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/photos-to-video.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://files.vovsoft.com/photos-to-video-portable.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/photos-to-video/',
	},
});
