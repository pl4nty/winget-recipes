export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'epatels',
		repo: 'ck-pdf-unlocker',
	},
	urls: [
		'https://github.com/epatels/ck-pdf-unlocker/releases/download/{github.rawTag}/ck-pdf-unlocker-setup-x64.exe',
		'https://github.com/epatels/ck-pdf-unlocker/releases/download/{github.rawTag}/ck-pdf-unlocker-setup-x64.msi',
	],
});
