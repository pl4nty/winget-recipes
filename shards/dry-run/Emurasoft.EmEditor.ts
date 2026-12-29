export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://support.emeditor.com/en/downloads/latest/installer/64'],
		regex: /emed64_(\d+(?:\.\d+)+)\.msi/i,
	},
});
