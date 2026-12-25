export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vortrix5',
		repo: 'sifty',
	},
	urls: [
		'https://github.com/Vortrix5/sifty/releases/download/v{version}/sifty.exe',
		'https://github.com/Vortrix5/sifty/releases/download/v{version}/sifty-setup.exe',
	],
});
