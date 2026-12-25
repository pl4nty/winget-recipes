export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Corsinvest',
		repo: 'cv4pve-report',
	},
	urls: [
		'https://github.com/Corsinvest/cv4pve-report/releases/download/{github.rawTag}/cv4pve-report.exe-win-arm64.zip',
		'https://github.com/Corsinvest/cv4pve-report/releases/download/{github.rawTag}/cv4pve-report.exe-win-x64.zip',
		'https://github.com/Corsinvest/cv4pve-report/releases/download/{github.rawTag}/cv4pve-report.exe-win-x86.zip',
	],
});
