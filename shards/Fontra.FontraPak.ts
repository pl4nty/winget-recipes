export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fontra',
		repo: 'fontra-pak',
	},
	urls: [
		'https://github.com/fontra/fontra-pak/releases/download/{version}/FontraPak-Windows-Installer.msi',
	],
});
