export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://screenbits.com/download',
		regex:
			/https:\/\/screenbits\.com\/downloads\/packages\/Screenbits\.Installer\-(\d+(?:\.\d+)+)\-x64\.msi/i,
	},
	urls: ['https://screenbits.com/downloads/packages/Screenbits.Installer-{version}-x64.msi'],
});
