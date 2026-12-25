export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Corsinvest',
		repo: 'cv4pve-autosnap',
	},
	urls: [
		'https://github.com/Corsinvest/cv4pve-autosnap/releases/download/{github.rawTag}/cv4pve-autosnap.exe-win-arm64.zip',
		'https://github.com/Corsinvest/cv4pve-autosnap/releases/download/{github.rawTag}/cv4pve-autosnap.exe-win-x64.zip',
		'https://github.com/Corsinvest/cv4pve-autosnap/releases/download/{github.rawTag}/cv4pve-autosnap.exe-win-x86.zip',
	],
});
