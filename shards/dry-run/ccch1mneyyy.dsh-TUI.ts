export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ccch1mneyyy',
		repo: 'dsh-TUI',
	},
	urls: [
		'https://github.com/ccch1mneyyy/dsh-TUI/releases/download/v{version}/dsh-tui-setup-win-x64.exe',
	],
});
