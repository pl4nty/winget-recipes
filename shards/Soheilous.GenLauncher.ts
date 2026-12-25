export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'soheilous',
		repo: 'GenLauncher',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/soheilous/GenLauncher/releases/download/v{version}/GenLauncher_{version}_x64-setup.exe',
	],
});
