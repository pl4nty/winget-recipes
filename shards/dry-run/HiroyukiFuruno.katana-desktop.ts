export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yukiyukiyukihiro',
		repo: 'KatanA',
	},
	urls: [
		'https://github.com/yukiyukiyukihiro/KatanA/releases/download/v{version}/KatanA-windows-x86_64.msi',
	],
});
