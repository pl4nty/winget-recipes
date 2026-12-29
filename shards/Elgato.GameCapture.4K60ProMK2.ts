export default defineShard({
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
});
