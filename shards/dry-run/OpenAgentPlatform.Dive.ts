export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenAgentPlatform',
		repo: 'Dive',
	},
	urls: [
		'https://github.com/OpenAgentPlatform/Dive/releases/download/v{version}/Dive-electron-{version}-win-x64.exe',
	],
});
