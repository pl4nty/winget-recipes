export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kukuruzka165',
		repo: 'materialgram',
	},
	urls: [
		'https://github.com/kukuruzka165/materialgram/releases/download/v{version}/win64_materialgram_v{version}.zip',
	],
});
