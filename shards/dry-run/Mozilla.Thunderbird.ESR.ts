export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/thunderbird_versions.json',
		path: 'THUNDERBIRD_ESR',
	},
	versionRemove: 'esr',
	urls: [
		'https://download-installer.cdn.mozilla.net/pub/thunderbird/releases/{data.THUNDERBIRD_ESR}/win32/en-US/Thunderbird%20Setup%20{data.THUNDERBIRD_ESR}.exe',
		'https://download-installer.cdn.mozilla.net/pub/thunderbird/releases/{data.THUNDERBIRD_ESR}/win64/en-US/Thunderbird%20Setup%20{data.THUNDERBIRD_ESR}.exe',
	],
});
