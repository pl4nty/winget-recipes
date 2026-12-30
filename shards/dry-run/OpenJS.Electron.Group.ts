function electron(major: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'electron',
			repo: 'electron',
			method: 'api-list',
			tagRegex: new RegExp(String.raw`^v?(?=${major}\.)`),
			perPage: 100,
		},
		urls: [
			'https://github.com/electron/electron/releases/download/{github.rawTag}/electron-v{version}-win32-ia32.zip',
			'https://github.com/electron/electron/releases/download/{github.rawTag}/electron-v{version}-win32-x64.zip',
			'https://github.com/electron/electron/releases/download/{github.rawTag}/electron-v{version}-win32-arm64.zip',
		],
	});
}

export default {
	'OpenJS.Electron.43': electron('43'),
	'OpenJS.Electron.44': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://releases.electronjs.org/releases.json',
			regex: /"version":"(44\.\d+\.\d+)"/i,
		},
		urls: [
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-x64.zip',
			'https://github.com/electron/electron/releases/download/v{version}/electron-v{version}-win32-arm64.zip',
		],
		releaseNotes: {
			source: 'github',
			owner: 'electron',
			repo: 'electron',
			tag: 'v{version}',
		},
	}),
	'OpenJS.Electron.45': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'electron',
			repo: 'electron',
			method: 'api-sort',
			tagRegex: /^v(?=45\.)/,
			perPage: 100,
			assetRegex: /^electron-v[\d.]+-win32-(?:x64|arm64)\.zip$/,
		},
	}),
};
