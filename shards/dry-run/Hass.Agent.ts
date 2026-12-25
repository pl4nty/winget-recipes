export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hass-agent',
		repo: 'HASS.Agent',
	},
	urls: [
		'https://github.com/hass-agent/HASS.Agent/releases/download/{version}/HASS.Agent.Installer.exe',
	],
});
