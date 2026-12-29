export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.python.org/ftp/python/index-windows.json',
		regex: /"sort-version":\s*"(3\.14\.\d+)"/i,
	},
	urls: [
		'https://www.python.org/ftp/python/{version}/python-{version}.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-amd64.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-arm64.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-win32.zip',
		'https://www.python.org/ftp/python/{version}/python-{version}-amd64.zip',
		'https://www.python.org/ftp/python/{version}/python-{version}-arm64.zip',
	],
});
