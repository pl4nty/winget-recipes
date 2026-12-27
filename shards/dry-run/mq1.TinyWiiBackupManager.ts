export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mq1',
		repo: 'TinyWiiBackupManager',
	},
	urls: [
		'https://github.com/mq1/TinyWiiBackupManager/releases/download/v{version}/TinyWiiBackupManager-v{version}-windows-x86.exe',
		'https://github.com/mq1/TinyWiiBackupManager/releases/download/v{version}/TinyWiiBackupManager-v{version}-windows-x64.exe',
		'https://github.com/mq1/TinyWiiBackupManager/releases/download/v{version}/TinyWiiBackupManager-v{version}-windows-arm64.exe',
	],
});
