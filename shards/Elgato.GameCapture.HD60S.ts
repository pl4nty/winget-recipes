export default defineShard({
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
});
