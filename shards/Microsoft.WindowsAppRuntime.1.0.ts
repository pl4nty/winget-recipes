export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-0?pivots=stable',
		regex: /<h2 id="(?<anchor>version-10\d+)">Version (?<version>1\.0\.\d+)<\/h2>/i,
	},
	urls: [
		'https://aka.ms/windowsappsdk/1.0/{version}/windowsappruntimeinstall-{version}-x64.exe',
		'https://aka.ms/windowsappsdk/1.0/{version}/windowsappruntimeinstall-{version}-x86.exe',
		'https://aka.ms/windowsappsdk/1.0/{version}/windowsappruntimeinstall-{version}-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-0?pivots=stable#{captures.anchor}',
	},
});
