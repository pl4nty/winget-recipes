export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MSFS-Mega-Pack',
		repo: 'MSFS2020-livery-manager',
	},
	urls: [
		{
			url: 'https://github.com/MSFS-Mega-Pack/MSFS2020-livery-manager/releases/download/{github.rawTag}/Liveries_Mega_Pack_Manager-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/MSFS-Mega-Pack/MSFS2020-livery-manager/releases/download/{github.rawTag}/Liveries_Mega_Pack_Manager-{version}-setup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
