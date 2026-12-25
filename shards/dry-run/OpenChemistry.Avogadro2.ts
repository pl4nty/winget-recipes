export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenChemistry',
		repo: 'avogadroapp',
	},
	urls: [
		'https://github.com/OpenChemistry/avogadroapp/releases/download/{version}/Avogadro2-{version}-win64.exe',
	],
});
