export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/thunderbird_versions.json',
		path: 'LATEST_THUNDERBIRD_VERSION',
	},
	urls: [
		'https://download-installer.cdn.mozilla.net/pub/thunderbird/releases/{data.LATEST_THUNDERBIRD_VERSION}/win32/multi/Thunderbird%20Setup%20{data.LATEST_THUNDERBIRD_VERSION}.msix',
		'https://download-installer.cdn.mozilla.net/pub/thunderbird/releases/{data.LATEST_THUNDERBIRD_VERSION}/win64/multi/Thunderbird%20Setup%20{data.LATEST_THUNDERBIRD_VERSION}.msix',
	],
});
