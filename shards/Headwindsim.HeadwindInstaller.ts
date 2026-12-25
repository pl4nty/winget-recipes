export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'headwindsim',
		repo: 'installer',
	},
	urls: [
		'https://github.com/headwindsim/installer/releases/download/{github.rawTag}/Headwind_Installer_Setup.exe',
	],
});
