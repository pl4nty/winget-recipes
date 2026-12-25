export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenChemistry',
		repo: 'avogadrolibs',
	},
	urls: [
		'https://github.com/OpenChemistry/avogadrolibs/releases/download/{version}/Avogadro2-{version}-win64.exe',
	],
});
