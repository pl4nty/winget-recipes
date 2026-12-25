export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GuqierMcl',
		repo: 'NexusPilot',
	},
	urls: [
		'https://github.com/GuqierMcl/NexusPilot/releases/download/v{version}/NexusPilot_{version}_x64-setup.exe',
	],
});
