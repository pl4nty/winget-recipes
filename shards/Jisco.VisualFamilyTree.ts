export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jisco',
		repo: 'VisualFamilyTree',
	},
	urls: [
		'https://github.com/Jisco/VisualFamilyTree/releases/download/{github.rawTag}/VisualFamilyTree.{version}.exe',
	],
});
