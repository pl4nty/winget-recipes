export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CKylinMC',
		repo: 'PasteMe',
	},
	urls: [
		'https://github.com/CKylinMC/PasteMe/releases/download/v{version}/PasteMe_{version}_x64-setup.exe',
		'https://github.com/CKylinMC/PasteMe/releases/download/v{version}/PasteMe_{version}_x64_en-US.msi',
	],
});
