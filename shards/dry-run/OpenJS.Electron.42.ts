export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'electron',
		repo: 'electron',
		method: 'api-list',
		tagRegex: /^v?(?=42\.)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/electron/electron/releases/download/{github.rawTag}/electron-v{version}-win32-ia32.zip',
		'https://github.com/electron/electron/releases/download/{github.rawTag}/electron-v{version}-win32-x64.zip',
		'https://github.com/electron/electron/releases/download/{github.rawTag}/electron-v{version}-win32-arm64.zip',
	],
});
