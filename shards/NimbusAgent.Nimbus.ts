export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nimbus-agent',
		repo: 'Nimbus',
	},
	urls: [
		'https://github.com/nimbus-agent/Nimbus/releases/download/v{version}/nimbus-headless-windows-x64.msi',
	],
});
