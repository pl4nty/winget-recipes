export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.python.org/downloads/windows/',
		regex: /ftp\/python\/(3\.1\.\d+)\/python-3\.1\.\d+\.amd64\.msi/i,
	},
	urls: [
		{
			url: 'https://www.python.org/ftp/python/{version}/python-{version}.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.python.org/ftp/python/{version}/python-{version}.amd64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.python.org/downloads/release/python-{version|.|}/',
	},
});
