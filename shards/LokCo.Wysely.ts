export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lokkky-explore',
		repo: 'wysely-releases',
	},
	urls: [
		'https://github.com/lokkky-explore/wysely-releases/releases/download/{github.rawTag}/Wysely_{version}_x64-setup.exe',
	],
});
