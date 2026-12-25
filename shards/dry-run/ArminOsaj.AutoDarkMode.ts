export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AutoDarkMode',
		repo: 'Windows-Auto-Night-Mode',
	},
	urls: [
		'https://github.com/AutoDarkMode/Windows-Auto-Night-Mode/releases/download/{version}/AutoDarkMode_Setup_{version}_x86.exe',
		'https://github.com/AutoDarkMode/Windows-Auto-Night-Mode/releases/download/{version}/AutoDarkMode_Setup_{version}_ARM64.exe',
	],
});
