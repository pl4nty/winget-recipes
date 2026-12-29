export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://crisisgoapp.s3.amazonaws.com/Windows/CrisisGo_latest.msi'],
});
