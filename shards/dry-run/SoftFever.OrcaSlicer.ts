export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OrcaSlicer',
		repo: 'OrcaSlicer',
	},
	urls: [
		'https://github.com/OrcaSlicer/OrcaSlicer/releases/download/v{version}/OrcaSlicer_Windows_Installer_V{version}_x64.exe',
		'https://github.com/OrcaSlicer/OrcaSlicer/releases/download/v{version}/OrcaSlicer_Windows_Installer_V{version}_arm64.exe',
	],
});
