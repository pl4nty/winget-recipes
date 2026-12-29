export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://app.tuta.com/desktop/latest.yml',
	},
	urls: [
		{
			url: 'https://github.com/tutao/tutanota/releases/download/tutanota-desktop-release-{version}/tutanota-desktop-win.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
