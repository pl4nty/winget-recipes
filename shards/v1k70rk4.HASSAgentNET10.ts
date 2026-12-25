export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'v1k70rk4',
		repo: 'HASS.Agent.NET10',
	},
	urls: [
		'https://github.com/v1k70rk4/HASS.Agent.NET10/releases/download/v{version}/HASS.Agent.NET10-Setup-{version}.exe',
	],
});
