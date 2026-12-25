export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'librun',
		repo: 'ha-backup-tool',
	},
	urls: [
		'https://github.com/librun/ha-backup-tool/releases/download/{github.rawTag}/ha-backup-tool-win-arm64.zip',
		'https://github.com/librun/ha-backup-tool/releases/download/{github.rawTag}/ha-backup-tool-win32.zip',
		'https://github.com/librun/ha-backup-tool/releases/download/{github.rawTag}/ha-backup-tool-win64.zip',
	],
});
