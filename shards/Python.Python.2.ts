export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.python.org/ftp/python/',
		regex: /href="(2\.\d+\.\d+)\/"/i,
	},
	version: '{version}150',
	urls: [
		'https://www.python.org/ftp/python/{version}/python-{version}.msi',
		'https://www.python.org/ftp/python/{version}/python-{version}.amd64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.python.org/downloads/release/python-{version|.|}/',
	},
});
