export default {
	'Elgato.GameCapture.4K60ProMK2': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://gc-updates.elgato.com/windows/drivers/4k60-pro-mk2/download.php'],
			regex:
				/^(?<url>https:\/\/\S+\/Game_Capture_4K60_Pro_MK2_(?<version>\d+\.\d+\.\d+\.\d+)(?:\.\d+)*\.exe)$/i,
		},
		urls: [
			{
				url: '{captures.url}',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://help.elgato.com/hc/en-us/articles/360027961152-Elgato-Hardware-Drivers',
		},
	}),
	'Elgato.GameCapture.HD': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.elgato.com/us/en/s/downloads',
			regex:
				/edge\.elgato\.com\/egc\/windows\/egcw\/(?<dir>[\d.]+)\/final\/GameCaptureSetup_(?<version>\d+(?:\.\d+)+)_x64\.msi/i,
		},
		urls: [
			'https://edge.elgato.com/egc/windows/egcw/{captures.dir}/final/GameCaptureSetup_{version}_x64.msi',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://help.elgato.com/hc/en-us/articles/360027964072-Elgato-Game-Capture-HD-Software-Release-Notes-Windows',
		},
	}),
	'Elgato.GameCapture.HD60S': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://gc-updates.elgato.com/windows/drivers/hd60-s/download.php'],
			regex: /\/(?<file>Game_Capture_HD60_S_(?<version>\d+\.\d+\.\d+\.\d+)(?:\.\d+)*)\.exe$/i,
		},
		urls: [
			{
				url: 'https://edge.elgato.com/egc/windows/drivers/hd60-s/{captures.file}.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://help.elgato.com/hc/en-us/articles/360027961152-Elgato-Hardware-Drivers',
		},
	}),
};
