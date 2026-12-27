export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eltos',
		repo: 'PasteIntoFile',
	},
	urls: [
		'https://github.com/eltos/PasteIntoFile/releases/download/v{version}/PasteIntoFile_v{version}_installer_signed.msi',
	],
});
