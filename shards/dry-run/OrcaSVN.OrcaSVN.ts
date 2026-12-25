export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wustites',
		repo: 'OrcaSVN',
	},
	urls: [
		'https://github.com/wustites/OrcaSVN/releases/download/v{version}/OrcaSVN_{version}_x64-setup.exe',
	],
});
