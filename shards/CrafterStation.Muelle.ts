export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crafter-station',
		repo: 'Muelle',
	},
	urls: [
		'https://github.com/crafter-station/Muelle/releases/download/v{version}/Muelle_{version}_x64-setup.exe',
	],
});
