export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Corsinvest',
		repo: 'cv4pve-diag',
	},
	urls: [
		'https://github.com/Corsinvest/cv4pve-diag/releases/download/v{version}/cv4pve-diag.exe-win-x86.zip',
		'https://github.com/Corsinvest/cv4pve-diag/releases/download/v{version}/cv4pve-diag.exe-win-x64.zip',
		'https://github.com/Corsinvest/cv4pve-diag/releases/download/v{version}/cv4pve-diag.exe-win-arm64.zip',
	],
});
