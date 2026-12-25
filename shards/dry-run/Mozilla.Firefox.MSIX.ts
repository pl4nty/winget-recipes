export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/firefox_versions.json',
		path: 'LATEST_FIREFOX_VERSION',
	},
	urls: [
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.LATEST_FIREFOX_VERSION}/win32/multi/Firefox%20Setup%20{data.LATEST_FIREFOX_VERSION}.msix',
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.LATEST_FIREFOX_VERSION}/win64/multi/Firefox%20Setup%20{data.LATEST_FIREFOX_VERSION}.msix',
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.LATEST_FIREFOX_VERSION}/win64-aarch64/multi/Firefox%20Setup%20{data.LATEST_FIREFOX_VERSION}.msix',
	],
});
