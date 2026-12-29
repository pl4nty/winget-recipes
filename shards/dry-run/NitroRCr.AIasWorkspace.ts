export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NitroRCr',
		repo: 'AIaW',
	},
	urls: [
		'https://github.com/NitroRCr/AIaW/releases/download/v{version}/AI.as.Workspace_{version}_x64-setup.exe',
	],
});
