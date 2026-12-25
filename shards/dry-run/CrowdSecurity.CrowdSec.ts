export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crowdsecurity',
		repo: 'crowdsec',
	},
	urls: [
		'https://github.com/crowdsecurity/crowdsec/releases/download/v{version}/crowdsec_{version}.msi',
	],
});
