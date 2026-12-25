export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://codeberg.org/api/v1/repos/yelosan/unicode-keyboard-layout-philippines/releases/latest',
		path: 'tag_name',
	},
	urls: [
		{
			url: 'https://codeberg.org/yelosan/unicode-keyboard-layout-philippines/releases/download/v{version}/PH-UKL-v{version}-Baybayin_pack%20%28Windows%29.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['BuhdQRTY/BuhdQRTY_amd64.msi'],
		},
		{
			url: 'https://codeberg.org/yelosan/unicode-keyboard-layout-philippines/releases/download/v{version}/PH-UKL-v{version}-Baybayin_pack%20%28Windows%29.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['BuhdQRTY/BuhdQRTY_i386.msi'],
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://codeberg.org/yelosan/unicode-keyboard-layout-philippines/releases/tag/v{version}',
	},
});
