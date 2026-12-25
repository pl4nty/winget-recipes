export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/thunderbird_versions.json',
		path: 'THUNDERBIRD_ESR',
	},
	versionRemove: 'esr',
	urls: [
		'https://download-installer.cdn.mozilla.net/pub/thunderbird/releases/{data.THUNDERBIRD_ESR}/win32/multi/Thunderbird%20Setup%20{data.THUNDERBIRD_ESR}.msix',
		'https://download-installer.cdn.mozilla.net/pub/thunderbird/releases/{data.THUNDERBIRD_ESR}/win64/multi/Thunderbird%20Setup%20{data.THUNDERBIRD_ESR}.msix',
	],
});
