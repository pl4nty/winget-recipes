export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lineuae',
		repo: 'exerese',
	},
	urls: [
		'https://github.com/lineuae/exerese/releases/download/{github.rawTag}/exerese_{version}_x64-setup.exe',
	],
});
