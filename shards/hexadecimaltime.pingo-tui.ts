export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hexadecimaltime',
		repo: 'pingo-tui',
	},
	urls: [
		'https://github.com/hexadecimaltime/pingo-tui/releases/download/v{version}/pingo-windows-amd64.exe',
	],
});
