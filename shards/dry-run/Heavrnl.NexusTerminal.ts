export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Heavrnl',
		repo: 'nexus-terminal',
	},
	urls: [
		'https://github.com/Heavrnl/nexus-terminal/releases/download/v{version}/Nexus-Terminal-Setup-v{version}-windows-x64.exe',
	],
});
