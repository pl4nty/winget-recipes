export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wiresock.net/wiresock-secure-connect/download',
		regex:
			/product=wiresock-secure-connect&amp;platform=windows_x64&amp;version=(?<build>(?<version>\d+\.\d+\.\d+)\.\d+)/i,
	},
	urls: [
		'https://wiresock.net/_api/download-release.php?product=wiresock-secure-connect&platform=x86&version={captures.build}&channel=winget',
		'https://wiresock.net/_api/download-release.php?product=wiresock-secure-connect&platform=x64&version={captures.build}&channel=winget',
		'https://wiresock.net/_api/download-release.php?product=wiresock-secure-connect&platform=ARM64&version={captures.build}&channel=winget',
	],
});
