export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.mediamonkey.com/MediaMonkey-2024_Setup.exe'],
		regex: /\/sw\/MediaMonkey_(2024(?:\.\d+)+)\.exe$/i,
	},
});
