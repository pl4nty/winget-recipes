export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cross-Cleaner',
		repo: 'Cross-Cleaner',
	},
	urls: [
		'https://github.com/Cross-Cleaner/Cross-Cleaner/releases/download/v{version}/Cross_Cleaner_Setup-no-updater.exe',
		'https://github.com/Cross-Cleaner/Cross-Cleaner/releases/download/v{version}/Cross_Cleaner_Setup_Arm64-no-updater.exe',
	],
});
