export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://product-details.mozilla.org/1.0/firefox_versions.json',
		path: 'LATEST_FIREFOX_VERSION',
	},
	urls: [
		'https://archive.mozilla.org/pub/firefox/releases/{version}/jsshell/jsshell-win64.zip',
		'https://archive.mozilla.org/pub/firefox/releases/{version}/jsshell/jsshell-win32.zip',
		'https://archive.mozilla.org/pub/firefox/releases/{version}/jsshell/jsshell-win64-aarch64.zip',
	],
	releaseNotes: {
		source: 'html',
		sourceUrl: 'https://www.firefox.com/en-US/firefox/{version}/releasenotes/',
		regex: /<section class="c-release-notes[^"]*">([\s\S]*?)<\/section>/i,
		releaseNotesUrl: 'https://www.firefox.com/en-US/firefox/{version}/releasenotes/',
		cleanup: false,
	},
});
