export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.airsquirrels.com/airparrot/download/app/windows/64',
			'https://www.airsquirrels.com/airparrot/download/app/windows/32',
		],
		regex: /AirParrot-(\d+(?:\.\d+)+)-(?:64|32)\.msi/i,
		method: 'head',
	},
	urls: [
		'https://download.airsquirrels.com/AirParrot3/Windows/AirParrot-{version}-64.msi',
		'https://download.airsquirrels.com/AirParrot3/Windows/AirParrot-{version}-32.msi',
	],
});
