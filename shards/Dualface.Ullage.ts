export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dualface',
		repo: 'ullage-cli',
	},
	urls: [
		'https://github.com/dualface/ullage-cli/releases/download/{github.rawTag}/ullage-x86_64-pc-windows-setup.exe',
	],
});
