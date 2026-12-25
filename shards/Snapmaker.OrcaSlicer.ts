export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snapmaker',
		repo: 'OrcaSlicer',
	},
	urls: [
		{
			url: 'https://github.com/Snapmaker/OrcaSlicer/releases/download/v{version}/Snapmaker_Orca_Windows_Installer_V{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
