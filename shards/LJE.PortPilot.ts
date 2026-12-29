export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lje970',
		repo: 'PortPilot',
	},
	urls: [
		'https://github.com/lje970/PortPilot/releases/download/v{version}/PortPilot_v{version}_win64.zip',
	],
});
