export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.clarosoftware.com/download/claroread'],
		regex: /\/claroread\/win\/[\d.]+\/ClaroRead-int-(\d+(?:\.\d+)+)-auth\.msi$/i,
	},
});
