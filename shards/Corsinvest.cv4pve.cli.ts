export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Corsinvest',
		repo: 'cv4pve-cli',
	},
	urls: [
		'https://github.com/Corsinvest/cv4pve-cli/releases/download/{github.rawTag}/cv4pve-cli.exe-win-x86.zip',
		'https://github.com/Corsinvest/cv4pve-cli/releases/download/{github.rawTag}/cv4pve-cli.exe-win-x64.zip',
		'https://github.com/Corsinvest/cv4pve-cli/releases/download/{github.rawTag}/cv4pve-cli.exe-win-arm64.zip',
	],
});
