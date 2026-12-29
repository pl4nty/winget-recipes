export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Corsinvest',
		repo: 'cv4pve-botgram',
	},
	urls: [
		'https://github.com/Corsinvest/cv4pve-botgram/releases/download/{github.rawTag}/cv4pve-botgram.exe-win-arm64.zip',
		'https://github.com/Corsinvest/cv4pve-botgram/releases/download/{github.rawTag}/cv4pve-botgram.exe-win-x64.zip',
		'https://github.com/Corsinvest/cv4pve-botgram/releases/download/{github.rawTag}/cv4pve-botgram.exe-win-x86.zip',
	],
});
