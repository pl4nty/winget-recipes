export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://storage.googleapis.com/nextdns_windows/info.json',
		path: 'stable.version',
	},
	urls: [
		'https://storage.googleapis.com/nextdns_windows/NextDNSSetup-{version}.msi',
		'https://storage.googleapis.com/nextdns_windows/NextDNSSetup-{version}.exe',
	],
});
