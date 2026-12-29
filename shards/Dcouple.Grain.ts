export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.rungrain.com/grain/win32/x64/latest.yml',
	},
	urls: [
		'https://updates.rungrain.com/grain/win32/x64/Grain-{version}-win-x64-setup.exe',
		'https://updates.rungrain.com/grain/win32/arm64/Grain-{version}-win-arm64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://rungrain.com/changelog#{version}',
	},
});
