export default {
	'Graebert.AresElectrical.2026': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://help.graebert.com/en/articles/11099173-download-links-of-ares-electrical-2026',
			regex:
				/files\.graebert\.com\/areselectrical\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_E_2026_SP[\d.]+_[\d.]+_\d+)_x64\.exe/i,
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		urls: ['https://files.graebert.com/areselectrical/{captures.dir}/{captures.file}_x64.exe'],
		releaseNotes: {
			releaseNotesUrl:
				'https://help.graebert.com/en/articles/11099151-ares-electrical-2026-release-notes',
		},
	}),
	'Graebert.AresElectrical.2027': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://www.graebert.com/getareselectrical'],
			regex:
				/\/areselectrical\/(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+)\/ARES_E_2027_SP[\d.]+_[\d.]+_\d+_x64\.exe$/i,
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		releaseNotes: {
			releaseNotesUrl:
				'https://help.graebert.com/en/articles/14552009-ares-electrical-2027-release-notes',
		},
	}),
};
