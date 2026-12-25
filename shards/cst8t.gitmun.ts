export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cst8t',
		repo: 'gitmun',
	},
	urls: [
		'https://github.com/cst8t/gitmun/releases/download/{github.rawTag}/Gitmun_{version}_x64-setup.exe',
		'https://github.com/cst8t/gitmun/releases/download/{github.rawTag}/Gitmun_{version}_x64.msi',
	],
});
