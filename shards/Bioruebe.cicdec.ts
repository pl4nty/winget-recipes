export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bioruebe',
		repo: 'cicdec',
	},
	urls: ['https://github.com/Bioruebe/cicdec/releases/download/{github.rawTag}/cicdec.zip'],
});
