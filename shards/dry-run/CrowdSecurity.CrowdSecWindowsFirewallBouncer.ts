export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crowdsecurity',
		repo: 'cs-windows-firewall-bouncer',
	},
	urls: [
		'https://github.com/crowdsecurity/cs-windows-firewall-bouncer/releases/download/v{version}/cs_windows_firewall_bouncer_setup.msi',
	],
});
