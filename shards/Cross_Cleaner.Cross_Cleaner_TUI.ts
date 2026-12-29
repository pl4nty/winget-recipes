export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cross-Cleaner',
		repo: 'Cross-Cleaner',
	},
	urls: [
		'https://github.com/Cross-Cleaner/Cross-Cleaner/releases/download/v{version}/Windows-Cross_Cleaner_TUI-no-updater.exe',
		'https://github.com/Cross-Cleaner/Cross-Cleaner/releases/download/v{version}/Windows-Arm64-Cross_Cleaner_TUI-no-updater.exe',
	],
});
