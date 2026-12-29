export default {
	'PyPy.PyPy.2.7': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.pypy.org/download.html',
			regex: /pypy2\.7-v(\d+(?:\.\d+)+)-win64\.zip/i,
		},
		urls: ['https://downloads.python.org/pypy/pypy2.7-v{version}-win64.zip'],
	}),
	'PyPy.PyPy.3.9': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://downloads.python.org/pypy/',
			regex: /href="pypy3\.9-v(\d+\.\d+\.\d+)-win64\.zip"/i,
		},
		urls: ['https://downloads.python.org/pypy/pypy3.9-v{version}-win64.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://doc.pypy.org/en/latest/release-v{version}.html',
		},
	}),
	'PyPy.PyPy.3.11': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://downloads.python.org/pypy/versions.json',
			regex: /\/pypy3\.11-v(\d+(?:\.\d+)+)-win64\.zip"/i,
		},
		urls: ['https://downloads.python.org/pypy/pypy3.11-v{version}-win64.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://doc.pypy.org/en/latest/release-v{version}.html',
		},
	}),
};
