export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'armadavalor',
		repo: 'WinKnife',
	},
	urls: [
		'https://github.com/armadavalor/WinKnife/releases/download/v{version}/WinKnife_{version}_x64-setup.exe',
	],
});
