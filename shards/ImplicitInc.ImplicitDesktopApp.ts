export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://s3.us-west-1.amazonaws.com/downloads.outlook-integration.com/software/ImplicitForOutlookIOSetup(x86).msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://s3.us-west-1.amazonaws.com/downloads.outlook-integration.com/software/ImplicitForOutlookIOSetup(x64).msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://s3.us-west-1.amazonaws.com/downloads.outlook-integration.com/software/ImplicitForOutlookIOSetup(x86).msi',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://io.outlook-integration.com/docs/release-notes/',
	},
});
