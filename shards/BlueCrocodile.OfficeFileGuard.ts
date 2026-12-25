export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://officefileguard.com/',
		regex: /OfficeFileGuard_Setup_v(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		{
			url: 'https://officefileguard.com/download/OfficeFileGuard_Setup_v{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
