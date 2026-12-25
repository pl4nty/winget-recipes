export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xbench.net/index.php/download',
		regex:
			/href=[\"']https:\/\/download\.xbench\.net\/Setup\.Xbench\.x64\.(?<version>\d+\.\d+)\.(?<build>\d+)\.zip[\"']/i,
	},
	version: '{version}.0.{captures.build}',
	urls: [
		'https://download.xbench.net/Setup.Xbench.x32.{version}.{captures.build}.zip',
		'https://download.xbench.net/Setup.Xbench.x64.{version}.{captures.build}.zip',
	],
});
