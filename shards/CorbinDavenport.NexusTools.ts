export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'corbindavenport',
		repo: 'nexus-tools',
	},
	urls: [
		'https://github.com/corbindavenport/nexus-tools/releases/download/{github.rawTag}/nexustools-windows-x64.zip',
	],
});
