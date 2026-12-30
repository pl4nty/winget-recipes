export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://windows-adminpanel.bitfabric.co/releases.win.json',
		path: 'Assets.0.Version',
	},
	urls: [
		'https://windows-adminpanel.bitfabric.co/{version}/AdminPanel.Client.Windows-win-Setup.exe',
	],
});
