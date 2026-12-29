export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'display',
	},
	redirectMatch: {
		url: ['https://support.factset.com/workstation/gr/64/'],
		regex: /FactSet_Workstation_(\d+(?:[._-]\d+)*)/i,
	},
});
