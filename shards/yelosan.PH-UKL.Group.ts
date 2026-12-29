function phUKL(name: string) {
	return defineShard({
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
				nestedInstallerMatches: [`${name}/${name}_amd64.msi`],
			},
			{
				url: 'https://codeberg.org/yelosan/unicode-keyboard-layout-philippines/releases/download/v{version}/PH-UKL-v{version}-Baybayin_pack%20%28Windows%29.zip',
				overrides: {
					Architecture: 'x86',
				},
				nestedInstallerMatches: [`${name}/${name}_i386.msi`],
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://codeberg.org/yelosan/unicode-keyboard-layout-philippines/releases/tag/v{version}',
		},
	});
}

export default {
	'yelosan.PH-UKL.BuhdQRTY': phUKL('BuhdQRTY'),
	'yelosan.PH-UKL.HanoQRTY': phUKL('HanoQRTY'),
	'yelosan.PH-UKL.TagbQRTY': phUKL('TagbQRTY'),
	'yelosan.PH-UKL.TglgQRTY': phUKL('TglgQRTY'),
};
