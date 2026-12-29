export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Carlton2001',
		repo: 'Oxyde_FM',
	},
	urls: [
		'https://github.com/Carlton2001/Oxyde_FM/releases/download/v{version}/Oxyde_FM_{version}_x64-setup.exe',
	],
});
