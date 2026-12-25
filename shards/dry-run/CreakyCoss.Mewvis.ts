export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CreakyCoss',
		repo: 'mewvis',
	},
	urls: [
		'https://github.com/CreakyCoss/mewvis/releases/download/v{version}/Mewvis_{version}_x64-setup.exe',
		'https://github.com/CreakyCoss/mewvis/releases/download/v{version}/Mewvis_{version}_arm64-setup.exe',
	],
});
