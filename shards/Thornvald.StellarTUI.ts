export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'basarersek',
		repo: 'Stellar-TUI',
	},
	urls: [
		'https://github.com/basarersek/Stellar-TUI/releases/download/v{version}/Stellar-setup-{version}.exe',
	],
});
