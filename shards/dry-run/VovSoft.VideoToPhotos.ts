export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/video-to-photos/',
		regex: /<span class="notranslate">Video to Photos (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/video-to-photos.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/video-to-photos-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/video-to-photos/',
	},
});
