export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.google.com/chromeos-readiness/ChromeOSReadinessBundle_latest_en.msi'],
		regex: /ChromeOSReadinessBundle_(?<version>\d+(?:\.\d+)+)_en\.msi$/i,
	},
});
