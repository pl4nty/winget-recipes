function aresCommander(id: string, year: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://help.graebert.com/en/articles/${id}-download-links-of-ares-commander-${year}`,
			regex: new RegExp(
				String.raw`files\.graebert\.com\/ares\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_C_${year}_SP[\d.]+_[\d.]+_\d+)_x64\.exe`,
				'i',
			),
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		urls: ['https://files.graebert.com/ares/{captures.dir}/{captures.file}_x64.exe'],
	});
}

export default {
	'Graebert.AresCommander.2022': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://help.graebert.com/en/articles/5630536-download-links-of-ares-commander-2022',
			regex:
				/files\.graebert\.com\/ares\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_C_2022_SP[\d.]+_[\d.]+_\d+)_x64\.exe/i,
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		urls: [
			'https://files.graebert.com/ares/{captures.dir}/{captures.file}_x64.exe',
			'https://files.graebert.com/ares/{captures.dir}/{captures.file}_x86.exe',
		],
	}),
	'Graebert.AresCommander.2023': aresCommander('6327581', '2023'),
	'Graebert.AresCommander.2024': aresCommander('7931293', '2024'),
	'Graebert.AresCommander.2025': aresCommander('9259920', '2025'),
	'Graebert.AresCommander.2026': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://help.graebert.com/en/articles/11070744-download-links-of-ares-commander-2026',
			regex:
				/files\.graebert\.com\/ares\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_C_2026_SP[\d.]+_[\d.]+_\d+)_x64\.exe/i,
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		urls: ['https://files.graebert.com/ares/{captures.dir}/{captures.file}_x64.exe'],
		releaseNotes: {
			releaseNotesUrl:
				'https://help.graebert.com/en/articles/11070080-ares-commander-2026-release-notes',
		},
	}),
	'Graebert.AresCommander.2027': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://www.graebert.com/cad-software/download/ares-commander/windows/latest64'],
			regex:
				/\/ares\/(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+)\/ARES_C_2027_SP[\d.]+_[\d.]+_\d+_x64\.exe$/i,
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		releaseNotes: {
			releaseNotesUrl:
				'https://help.graebert.com/en/articles/14717266-ares-commander-2027-release-notes',
		},
	}),
};
