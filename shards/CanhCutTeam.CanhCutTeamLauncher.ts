export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.canhcutteam.com/Launcher/CanhCutTeam_Setup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.canhcutteam.com/Launcher/CanhCutTeam_Setup.msi',
		header: 'etag',
	},
	replace: true,
});
