export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://opencode.ai/update/api/latest/desktop/opencode/latest.yml',
	},
	urls: [
		'https://opencode.ai/files/bin/{version}/opencode-desktop-win-x64.exe',
		'https://opencode.ai/files/bin/{version}/opencode-desktop-win-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/anomalyco/opencode/releases/tag/v{version}',
	},
});
