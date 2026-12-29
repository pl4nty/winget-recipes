export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://help.mypurecloud.com/release-notes-home/genesys-cloud-for-windows-desktop-app-release-notes/',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://app.mypurecloud.com/directory-windows/build-assets/{version}-274/genesys-cloud-windows-{version}-x64.exe',
		'https://app.mypurecloud.com/directory-windows/build-assets/{version}-274/genesys-cloud-windows-{version}-x64.msi',
	],
});
