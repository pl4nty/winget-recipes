export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://downloadplugins.citrix.com/ReceiverUpdates/Prod/catalog_win3.xml',
		regex: /CitrixWorkspaceApp(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://downloadplugins.citrix.com/ReceiverUpdates/Prod/Receiver/Win/CitrixWorkspaceApp{version}.exe',
		'https://downloadplugins.citrix.com/ReceiverUpdates/Prod/Receiver/Win/CitrixWorkspaceApp_x64_{version}.exe',
		'https://downloadplugins.citrix.com/ReceiverUpdates/Prod/Receiver/Win/CitrixWorkspaceApp_arm64_{version}.exe',
	],
});
