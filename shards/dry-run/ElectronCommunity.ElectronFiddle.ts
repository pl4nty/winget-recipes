export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'electron',
		repo: 'fiddle',
	},
	urls: [
		'https://github.com/electron/fiddle/releases/download/v{version}/electron-fiddle-{version}-win32-ia32-setup.exe',
		'https://github.com/electron/fiddle/releases/download/v{version}/electron-fiddle-{version}-win32-x64-setup.exe',
	],
});
