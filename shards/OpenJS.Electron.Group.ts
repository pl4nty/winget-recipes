function electron(major: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://releases.electronjs.org/releases.json',
			regex: new RegExp(String.raw`"version":"(${major}\.\d+\.\d+)"`, 'i'),
		},
		urls: [
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-ia32.zip',
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-x64.zip',
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-arm64.zip',
		],
		releaseNotes: {
			source: 'github',
			owner: 'electron',
			repo: 'electron',
			tag: 'v{version}',
		},
	});
}

function electronPageMatch(major: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://releases.electronjs.org/releases.json',
			regex: new RegExp(String.raw`"version":"(?<version>${major}\.\d+\.\d+)"`, 'i'),
		},
		urls: [
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-ia32.zip',
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-x64.zip',
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-arm64.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://github.com/electron/electron/releases/tag/v{version}',
		},
	});
}

export default {
	'OpenJS.Electron.33': electron('33'),
	'OpenJS.Electron.34': electron('34'),
	'OpenJS.Electron.35': electron('35'),
	'OpenJS.Electron.36': electron('36'),
	'OpenJS.Electron.37': electronPageMatch('37'),
	'OpenJS.Electron.38': electronPageMatch('38'),
	'OpenJS.Electron.39': electronPageMatch('39'),
	'OpenJS.Electron.40': electron('40'),
	'OpenJS.Electron.41': electron('41'),
	'OpenJS.Electron.42': electron('42'),
};
