export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://timesynctool.com/',
		regex:
			/Version (?<version>\d+(?:\.\d+)+) - Current Stable Version:\s*<ul>\s*<li>Installer: <a href="(?<file>NetTimeSetup-[^"]+\.exe)"/i,
	},
	urls: ['https://timesynctool.com/{captures.file}'],
});
