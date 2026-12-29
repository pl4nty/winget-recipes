export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.frostwire.com/download/?os=windows&skip=1',
		regex:
			/releases\/download\/frostwire-desktop-(\d+(?:\.\d+)+)-build-(?<build>\d+)\/frostwire-[\d.]+\.windows\.exe/i,
	},
	version: '{version}.{captures.build}',
	urls: [
		{
			url: 'https://github.com/frostwire/frostwire/releases/download/frostwire-desktop-{version}-build-{captures.build}/frostwire-{version}.windows.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		source: 'github',
		owner: 'frostwire',
		repo: 'frostwire',
		tag: 'frostwire-desktop-{version}-build-{captures.build}',
	},
});
