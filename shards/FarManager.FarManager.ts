export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.farmanager.com/download.php',
		regex: /files\/Far30b(?<version>\d+)\.x64\.(?<date>\d+)\.msi/i,
	},
	version: '3.0.{version}',
	urls: [
		{
			url: 'https://www.farmanager.com/files/Far30b{version}.x64.{captures.date}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.farmanager.com/files/Far30b{version}.x86.{captures.date}.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.farmanager.com/files/Far30b{version}.ARM64.{captures.date}.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
