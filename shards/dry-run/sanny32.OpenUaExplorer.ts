export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sanny32',
		repo: 'OpenUaExplorer',
	},
	urls: [
		'https://github.com/sanny32/OpenUaExplorer/releases/download/v{version}/ouaexp-{version}-win64-setup.exe',
	],
});
