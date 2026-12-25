export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.php.net/~windows/releases/releases.json',
		regex:
			/"8\.5":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
	},
	urls: [
		'https://downloads.php.net/~windows/releases/archives/php-{version}-nts-Win32-{captures.toolset}-x64.zip',
		'https://downloads.php.net/~windows/releases/archives/php-{version}-nts-Win32-{captures.toolset}-x86.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.php.net/ChangeLog-8.php#{version}',
	},
});
