export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aka.ms/avdmmr/msi'],
		regex: /MsMMRHostInstaller_(\d+(?:\.\d+)+)_x64\.msi/i,
	},
});
