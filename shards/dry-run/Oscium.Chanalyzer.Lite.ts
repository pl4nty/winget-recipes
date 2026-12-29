export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oscium.com/downloads/',
		regex: /Chanalyzer_Lite\/ChanLite-Installer-(\d+(?:\.\d+)+)\.0\.msi/i,
	},
	urls: [
		'https://metageek-desktop.nyc3.digitaloceanspaces.com/downloads/archives/Chanalyzer_Lite/ChanLite-Installer-{version}.0.msi',
	],
});
