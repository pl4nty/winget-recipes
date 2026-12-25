export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.python.org/downloads/windows/',
		regex: /ftp\/python\/(3\.11\.\d+)\/python-3\.11\.\d+-amd64\.exe/i,
	},
	urls: [
		'https://www.python.org/ftp/python/{version}/python-{version}.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-amd64.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.python.org/release/{version}/whatsnew/changelog.html',
	},
});
