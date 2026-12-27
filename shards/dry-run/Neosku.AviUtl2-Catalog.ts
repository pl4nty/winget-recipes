export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Neosku',
		repo: 'aviutl2-catalog',
	},
	urls: [
		'https://github.com/Neosku/aviutl2-catalog/releases/download/v{version}/AviUtl2_Catalog_{version}_x64-setup.exe',
	],
});
