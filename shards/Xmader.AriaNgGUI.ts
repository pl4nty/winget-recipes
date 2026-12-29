export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xmader',
		repo: 'aria-ng-gui',
	},
	urls: [
		'https://github.com/Xmader/aria-ng-gui/releases/download/v{version}/AriaNgGUI-win32-x64.zip',
		'https://github.com/Xmader/aria-ng-gui/releases/download/v{version}/AriaNgGUI-win32-ia32.zip',
	],
});
