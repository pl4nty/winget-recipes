export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.copytrans.studio/en/app-download/?program=CTST'],
		regex: /\/CopyTransStudiov(\d+(?:\.\d+)+)\.exe$/i,
	},
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
});
