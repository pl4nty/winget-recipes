export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DNSControl',
		repo: 'dnscontrol',
	},
	urls: [
		'https://github.com/DNSControl/dnscontrol/releases/download/v{version}/dnscontrol_{version}_windows_amd64.zip',
		'https://github.com/DNSControl/dnscontrol/releases/download/v{version}/dnscontrol_{version}_windows_arm64.zip',
	],
});
