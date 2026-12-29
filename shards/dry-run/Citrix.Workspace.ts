export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://downloadplugins.citrix.com/ReceiverUpdates/Prod/catalog_win3_arm64.xml',
		path: 'Catalog.0.CatalogVersion.0.Installers.0.Installer.0.Version.0',
	},
	urls: [
		'https://downloadplugins.citrix.com/ReceiverUpdates/Prod/Receiver/Win/CitrixWorkspaceApp_x64_{version}.exe',
		'https://downloadplugins.citrix.com/ReceiverUpdates/Prod/Receiver/Win/CitrixWorkspaceApp_arm64_{version}.exe',
	],
});
