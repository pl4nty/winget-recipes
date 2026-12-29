export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://openmolecules.org/',
		regex: /DataWarrior\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://openmolecules.org/datawarrior/datawarrior{version|.|}.msi'],
});
