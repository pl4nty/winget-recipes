export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Open-DUMP-Viewer',
		repo: 'Open-DUMP-Viewer',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /-beta$/,
	},
	urls: [
		'https://github.com/Open-DUMP-Viewer/Open-DUMP-Viewer/releases/download/{github.rawTag}/OpenDumpViewer_v{version}-beta_installer_x64.exe',
		'https://github.com/Open-DUMP-Viewer/Open-DUMP-Viewer/releases/download/{github.rawTag}/OpenDumpViewer_v{version}-beta_installer_arm64.exe',
	],
});
