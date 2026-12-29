export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://apps.mypurecloud.com/directory-windows/',
		regex:
			/build-assets\/(?<build>[\d.]+-\d+)\/genesys-cloud-windows-(?<version>\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		'https://app.mypurecloud.com/directory-windows/build-assets/{captures.build}/genesys-cloud-windows-{version}-x64.exe',
		'https://app.mypurecloud.com/directory-windows/build-assets/{captures.build}/genesys-cloud-windows-{version}-x64.msi',
	],
});
