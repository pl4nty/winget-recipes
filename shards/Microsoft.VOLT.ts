export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'display',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	redirectMatch: {
		url: ['https://aka.ms/MicrosoftVOLT'],
		regex: /(MicrosoftVOLT)\.msi/i,
	},
});
