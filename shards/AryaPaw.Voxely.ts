export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AryaPaw',
		repo: 'voxely',
	},
	urls: [
		'https://github.com/AryaPaw/voxely/releases/download/{github.rawTag}/Voxely_{version}_x64-setup.exe',
	],
});
