export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.reasyze.com/sniptool/',
		regex: /downloads\/sniptool\/v(\d+(?:\.\d+)+)\/Sniptool_Setup\.msi/i,
	},
	urls: [
		{
			url: 'https://www.reasyze.com/downloads/sniptool/v{version}/Sniptool_Setup.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.reasyze.com/sniptool/',
	},
});
