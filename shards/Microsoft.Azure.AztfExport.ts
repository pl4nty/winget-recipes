export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'aztfexport',
	},
	urls: [
		'https://github.com/Azure/aztfexport/releases/download/v{version}/aztfexport_v{version}_x64.msi',
		'https://github.com/Azure/aztfexport/releases/download/v{version}/aztfexport_v{version}_x86.msi',
	],
});
