export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.python.org/downloads/windows/',
		regex: /ftp\/python\/(?<version>3\.10\.\d+)\/python-3\.10\.\d+-amd64\.exe/i,
	},
	urls: [
		'https://www.python.org/ftp/python/{version}/python-{version}.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-amd64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.python.org/release/{version}/whatsnew/changelog.html',
	},
});
