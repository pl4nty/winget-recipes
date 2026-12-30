export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'https://damassets.autodesk.net/content/dam/autodesk/external-assets/support-articles/autodesk-single-signon-win/adsso_2025_64-bit-update_installer.zip',
			nestedInstallerMatches: ['AdSSO.msi'],
		},
	],
});
