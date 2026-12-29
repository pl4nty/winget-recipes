export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.python.org/ftp/python/index-windows.json',
		regex: /python-(3\.15\.\d+)-win32\.zip/i,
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
