export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://emcosoftware.com/msi-package-builder/download',
		regex: /Version\s+(?<version>12\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://storage.emcosoftware.com/download/archive/msipackagebuilder/v12/MSIPackageBuilderSetup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://emcosoftware.com/msi-package-builder/whats-new',
	},
});
