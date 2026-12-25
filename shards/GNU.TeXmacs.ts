export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.texmacs.org/Download/ftp/tmftp/windows/',
		regex: /TeXmacs-(\d+(?:\.\d+)+)-x86_64\.exe"/i,
	},
	urls: ['https://www.texmacs.org/Download/ftp/tmftp/windows/TeXmacs-{version}-x86_64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.texmacs.org/tmweb/about/changes.en.html',
	},
});
