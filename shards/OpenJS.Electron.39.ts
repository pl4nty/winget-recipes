export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.electronjs.org/releases.json',
		regex: /"version":"(?<version>39\.\d+\.\d+)"/i,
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
