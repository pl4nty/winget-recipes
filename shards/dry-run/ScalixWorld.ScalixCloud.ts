export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scalixworld',
		repo: 'scalix-cloud-cli',
	},
	urls: [
		'https://github.com/scalixworld/scalix-cloud-cli/releases/download/v{version}/scalix-cloud-x86_64-pc-windows-msvc.exe',
	],
});
