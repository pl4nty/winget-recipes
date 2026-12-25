export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.python.org/downloads/windows/',
		regex: /\/ftp\/python\/3\.14\.\d+\/python-(3\.14\.\d+)-embed-amd64\.zip"/i,
	},
	urls: [
		{
			url: 'https://www.python.org/ftp/python/{version}/python-{version}-embed-amd64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.python.org/ftp/python/{version}/python-{version}-embed-win32.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.python.org/ftp/python/{version}/python-{version}-embed-arm64.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
