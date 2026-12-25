export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/firefox_versions.json',
		path: 'FIREFOX_ESR',
	},
	versionRemove: 'esr',
	urls: [
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win32/multi/Firefox%20Setup%20{data.FIREFOX_ESR}.msix',
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win64/multi/Firefox%20Setup%20{data.FIREFOX_ESR}.msix',
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win64-aarch64/multi/Firefox%20Setup%20{data.FIREFOX_ESR}.msix',
	],
});
