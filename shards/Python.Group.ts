function python(minor: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.python.org/downloads/windows/',
			regex: new RegExp(
				String.raw`ftp\/python\/(3\.${minor}\.\d+)\/python-3\.${minor}\.\d+\.amd64\.msi`,
				'i',
			),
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
}

function pythonPageMatch(minor: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.python.org/downloads/windows/',
			regex: new RegExp(
				String.raw`ftp\/python\/(3\.${minor}\.\d+)\/python-3\.${minor}\.\d+-amd64\.exe`,
				'i',
			),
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
}

function pythonPageMatch2(minor: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.python.org/downloads/windows/',
			regex: new RegExp(
				String.raw`ftp\/python\/(?<version>3\.${minor}\.\d+)\/python-3\.${minor}\.\d+-amd64\.exe`,
				'i',
			),
		},
		urls: [
			'https://www.python.org/ftp/python/{version}/python-{version}.exe',
			'https://www.python.org/ftp/python/{version}/python-{version}-amd64.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://docs.python.org/release/{version}/whatsnew/changelog.html',
		},
	});
}

export default {
	'Python.Launcher': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.python.org/downloads/windows/',
			regex: /Latest Python 3 Release - Python (\d+\.\d+\.\d+)/i,
		},
		urls: ['https://www.python.org/ftp/python/{version}/win32/launcher.msi'],
	}),
	'Python.Python.2': defineShard({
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
	}),
	'Python.Python.3.0': python('0'),
	'Python.Python.3.1': python('1'),
	'Python.Python.3.2': python('2'),
	'Python.Python.3.3': python('3'),
	'Python.Python.3.4': python('4'),
	'Python.Python.3.5': pythonPageMatch('5'),
	'Python.Python.3.6': pythonPageMatch('6'),
	'Python.Python.3.7': pythonPageMatch('7'),
	'Python.Python.3.8': pythonPageMatch('8'),
	'Python.Python.3.9': pythonPageMatch2('9'),
	'Python.Python.3.10': pythonPageMatch2('10'),
	'Python.Python.3.11': defineShard({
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
	}),
	'Python.Python.3.12': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.python.org/downloads/windows/',
			regex: /\/ftp\/python\/3\.12\.\d+\/python-(?<version>3\.12\.\d+)-amd64\.exe"/i,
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
			{
				url: 'https://www.python.org/ftp/python/{version}/python-{version}-arm64.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://docs.python.org/release/{version}/whatsnew/changelog.html#python-{version|.|-}',
		},
	}),
	'Python.PythonEmbeddablePackage.3.14': defineShard({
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
	}),
};
