export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/FilePermissions/FilePermissionsCheckInstaller.zip',
			nestedInstallerMatches: ['FilePermissionsCheckInstaller.exe'],
		},
	],
});
