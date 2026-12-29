export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.voxbi.team/windows/updates.txt',
		regex: /Voxbi(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		{
			url: 'https://download.voxbi.team/windows/Voxbi{version}.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
