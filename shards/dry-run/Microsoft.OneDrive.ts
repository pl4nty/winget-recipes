export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://g.live.com/1rewlive5skydrive/OneDriveProductionV2',
		path: 'root.0.update.0._attributes.currentversion',
	},
	urls: [
		'https://oneclient.sfx.ms/Win/Installers/{version}/OneDriveSetup.exe',
		'https://oneclient.sfx.ms/Win/Installers/{version}/amd64/OneDriveSetup.exe',
		'https://oneclient.sfx.ms/Win/Installers/{version}/arm64/OneDriveSetup.exe',
	],
});
