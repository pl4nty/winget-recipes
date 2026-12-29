export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.jetbrains.com/fleet/launcher/windows_x64/launcher-261.232.34.exe'],
		regex: /launcher-(\d+(?:\.\d+)+)/i,
	},
});
