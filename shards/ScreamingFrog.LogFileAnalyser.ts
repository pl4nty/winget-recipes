export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://download.screamingfrog.co.uk/products/log-file-analyser/ScreamingFrogLogFileAnalyser.exe',
		],
		regex: /\/ScreamingFrogLogFileAnalyser-(\d+(?:\.\d+)+)\.exe$/i,
	},
});
