export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://passcovery.com/download/passcoverysuite64.exe'],
		regex: /Passcovery_Suite_(\d+(?:\.\d+)+)_x64\.msi/i,
	},
	version: {
		source: 'display',
	},
});
