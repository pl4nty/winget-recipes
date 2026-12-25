export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/firefox_versions.json',
		path: 'LATEST_FIREFOX_VERSION',
	},
	urls: [
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.LATEST_FIREFOX_VERSION}/win32/ca-valencia/Firefox%20Setup%20{data.LATEST_FIREFOX_VERSION}.exe',
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.LATEST_FIREFOX_VERSION}/win64/ca-valencia/Firefox%20Setup%20{data.LATEST_FIREFOX_VERSION}.exe',
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.LATEST_FIREFOX_VERSION}/win64-aarch64/ca-valencia/Firefox%20Setup%20{data.LATEST_FIREFOX_VERSION}.exe',
	],
});
