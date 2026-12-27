// The file name has the first two parts of the MSI version (14.41.137.0). The last two were the same in 13.250.
export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://go.microsoft.com/fwlink/?linkid=849754',
			'https://go.microsoft.com/fwlink/?linkid=849755',
			'https://go.microsoft.com/fwlink/?linkid=2114630',
		],
		regex: /MouseKeyboardCenter_[a-z0-9]+_ENG_(\d+(?:\.\d+)+)\.exe/i,
	},
	version: '{version}.137.0',
});
