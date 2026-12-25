export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0?pivots=stable',
		regex:
			/<h2 id="(?<anchor>version-20[^"]*)">Version (?:2\.0 [^(<]*\()?(?<version>2\.0\.\d+)\)?</i,
	},
	urls: [
		'https://aka.ms/windowsappsdk/2.0/{version}/windowsappruntimeinstall-x86.exe',
		'https://aka.ms/windowsappsdk/2.0/{version}/windowsappruntimeinstall-x64.exe',
		'https://aka.ms/windowsappsdk/2.0/{version}/windowsappruntimeinstall-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0#{captures.anchor}',
	},
});
