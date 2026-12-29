export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.python.org/ftp/python/index-windows.json',
		regex: /"sort-version":\s*"(3\.13\.\d+)"/i,
	},
	urls: [
		'https://www.python.org/ftp/python/{version}/python-{version}.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-amd64.exe',
		'https://www.python.org/ftp/python/{version}/python-{version}-arm64.exe',
	],
});
