export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glpi-project',
		repo: 'glpi-agent',
	},
	urls: [
		'https://github.com/glpi-project/glpi-agent/releases/download/{version}/GLPI-Agent-{version}-x64.msi',
	],
});
