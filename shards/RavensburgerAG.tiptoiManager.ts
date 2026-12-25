export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tiptoi.de/manager',
		regex:
			/https:\/\/files\.tiptoi\.ravensburger\.cloud\/Installer\/(\d+\.\d+)\/tiptoi_Manager_Installer\.exe/i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://files.tiptoi.ravensburger.cloud/Installer/{version}/tiptoi_Manager_Installer.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
