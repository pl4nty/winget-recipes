export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Okabe-Rintarou-0',
		repo: 'SJTU-Canvas-Helper',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/Okabe-Rintarou-0/SJTU-Canvas-Helper/releases/download/{github.rawTag}/SJTU.Canvas.Helper_{version}_x86-setup.exe',
		'https://github.com/Okabe-Rintarou-0/SJTU-Canvas-Helper/releases/download/{github.rawTag}/SJTU.Canvas.Helper_{version}_x64-setup.exe',
		'https://github.com/Okabe-Rintarou-0/SJTU-Canvas-Helper/releases/download/{github.rawTag}/SJTU.Canvas.Helper_{version}_x86_en-US.msi',
		'https://github.com/Okabe-Rintarou-0/SJTU-Canvas-Helper/releases/download/{github.rawTag}/SJTU.Canvas.Helper_{version}_x64_en-US.msi',
	],
});
