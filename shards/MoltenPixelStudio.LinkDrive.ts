export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MoltenPixelStudio',
		repo: 'linkdrive',
	},
	urls: [
		'https://github.com/MoltenPixelStudio/linkdrive/releases/download/v{version}/LinkDrive-Setup-{version}-win-x64.exe',
	],
});
