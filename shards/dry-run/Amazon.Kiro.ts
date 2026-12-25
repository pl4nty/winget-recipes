export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://prod.download.desktop.kiro.dev/stable/metadata-win32-x64-user-stable.json',
		path: 'currentRelease',
	},
	urls: [
		'https://prod.download.desktop.kiro.dev/releases/stable/win32-x64/signed/{version}/kiro-ide-{version}-stable-win32-x64.exe',
		'https://prod.download.desktop.kiro.dev/releases/stable/win32-x64/signed/{version}/kiro-ide-{version}-stable-win32-x64-system.exe',
		'https://prod.download.desktop.kiro.dev/releases/stable/win32-arm64/signed/{version}/kiro-ide-{version}-stable-win32-arm64.exe',
		'https://prod.download.desktop.kiro.dev/releases/stable/win32-arm64/signed/{version}/kiro-ide-{version}-stable-win32-arm64-system.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://kiro.dev/changelog/',
	},
});
