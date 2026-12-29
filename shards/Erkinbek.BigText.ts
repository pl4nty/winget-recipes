export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Erkinbek',
		repo: 'bigtext',
	},
	urls: [
		'https://github.com/Erkinbek/bigtext/releases/download/v{version}/bigtext-setup-windows-x64.exe',
	],
});
