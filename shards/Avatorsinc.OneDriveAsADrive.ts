export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Avatorsinc',
		repo: 'OneDriveAsADrive',
	},
	urls: [
		'https://github.com/Avatorsinc/OneDriveAsADrive/releases/download/{github.rawTag}/OneDriveAsADrive-Setup-v{version}.exe',
	],
});
