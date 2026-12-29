export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://metageek.link/chanalyzer-appcast-tls',
		path: 'channels.0.version',
	},
	urls: [
		'https://metageek-desktop.nyc3.digitaloceanspaces.com/downloads/archives/Chanalyzer_5/Chanalyzer-Installer-{version}.msi',
	],
});
