export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FajoX1',
		repo: 'fagramdesktop',
	},
	urls: [
		'https://github.com/FajoX1/fagramdesktop/releases/download/{github.rawTag}/FAgram_x32_installer.exe',
		'https://github.com/FajoX1/fagramdesktop/releases/download/{github.rawTag}/FAgram_x32_portable.zip',
		'https://github.com/FajoX1/fagramdesktop/releases/download/{github.rawTag}/FAgram_x64_installer.exe',
		'https://github.com/FajoX1/fagramdesktop/releases/download/{github.rawTag}/FAgram_x64_portable.zip',
	],
});
