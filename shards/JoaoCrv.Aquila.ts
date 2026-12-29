export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JoaoCrv',
		repo: 'Aquila',
	},
	urls: [
		'https://github.com/JoaoCrv/Aquila/releases/download/v{version}/Aquila-win-Setup.exe',
	],
});
