export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Corsinvest',
		repo: 'cv4pve-vdi',
	},
	urls: [
		'https://github.com/Corsinvest/cv4pve-vdi/releases/download/{github.rawTag}/cv4pve-vdi.exe-win-x86.zip',
		'https://github.com/Corsinvest/cv4pve-vdi/releases/download/{github.rawTag}/cv4pve-vdi.exe-win-x64.zip',
		'https://github.com/Corsinvest/cv4pve-vdi/releases/download/{github.rawTag}/cv4pve-vdi.exe-win-arm64.zip',
	],
});
