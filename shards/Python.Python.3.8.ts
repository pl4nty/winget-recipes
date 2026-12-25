export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.python.org/downloads/windows/',
		regex: /ftp\/python\/(3\.8\.\d+)\/python-3\.8\.\d+-amd64\.exe/i,
	},
	urls: [
		{
			url: 'https://www.python.org/ftp/python/{version}/python-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.python.org/ftp/python/{version}/python-{version}-amd64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.python.org/downloads/release/python-{version|.|}/',
	},
});
