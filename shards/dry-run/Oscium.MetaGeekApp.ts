export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://metageek.link/metageek-app-appcast-tls',
		path: 'channels.0.version',
	},
	urls: ['https://files.oscium.com/downloads/MetaGeek-App-{version}-win-x64.msi'],
});
