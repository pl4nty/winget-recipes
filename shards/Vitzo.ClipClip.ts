export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://get.clipclip.com/index.php?p=direct'],
		regex: /\/builds\/(\d+(?:\.\d+)+)\/ClipClipSetup\.exe/i,
	},
});
