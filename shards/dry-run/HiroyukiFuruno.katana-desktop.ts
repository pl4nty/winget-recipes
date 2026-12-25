export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HiroyukiFuruno',
		repo: 'KatanA',
	},
	urls: [
		'https://github.com/HiroyukiFuruno/KatanA/releases/download/v{version}/KatanA-windows-x86_64.msi',
	],
});
