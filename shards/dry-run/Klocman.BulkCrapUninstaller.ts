export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BCUninstaller',
		repo: 'Bulk-Crap-Uninstaller',
	},
	version: '{version}.0.0',
	urls: [
		'https://github.com/BCUninstaller/Bulk-Crap-Uninstaller/releases/download/{github.rawTag}/BCUninstaller_{version}.0_setup.exe',
	],
});
