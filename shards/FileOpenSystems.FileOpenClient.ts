export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://plugin.fileopen.com/current/FileOpenInstaller.exe'],
	state: {
		source: 'response-header',
		url: 'https://plugin.fileopen.com/current/FileOpenInstaller.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://plugin.fileopen.com/all.aspx',
	},
});
