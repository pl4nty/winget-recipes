// Upstream uses this code because the detected one is also used by Mozilla.Firefox
const overrides = {
	ProductCode: 'Mozilla Firefox ESR',
	AppsAndFeaturesEntries: [{ ProductCode: 'Mozilla Firefox ESR' }],
};

export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/firefox_versions.json',
		path: 'FIREFOX_ESR',
	},
	versionRemove: 'esr',
	urls: [
		{
			url: 'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win32/sat/Firefox%20Setup%20{data.FIREFOX_ESR}.exe',
			overrides,
		},
		{
			url: 'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win64/sat/Firefox%20Setup%20{data.FIREFOX_ESR}.exe',
			overrides,
		},
		{
			url: 'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win64-aarch64/sat/Firefox%20Setup%20{data.FIREFOX_ESR}.exe',
			overrides,
		},
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win32/sat/Firefox%20Setup%20{data.FIREFOX_ESR}.msi',
		'https://download-installer.cdn.mozilla.net/pub/firefox/releases/{data.FIREFOX_ESR}/win64/sat/Firefox%20Setup%20{data.FIREFOX_ESR}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.firefox.com/en-US/firefox/{version}/releasenotes/',
	},
});
