export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bhupas',
		repo: 'revit',
	},
	urls: [
		'https://github.com/bhupas/revit/releases/download/v{version}/nullCarbon-LCA-Export-win64-{version}.msi',
	],
});
