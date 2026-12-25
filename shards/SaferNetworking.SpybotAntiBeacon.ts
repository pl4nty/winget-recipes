export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.safer-networking.org/antibeaconallocator.php'],
		regex: /\/SpybotAntiBeacon-(\d+(?:\.\d+)+)-setup\.exe$/i,
	},
	urls: ['https://download.spybot.info/AntiBeacon/SpybotAntiBeacon-{version}-setup.exe'],
});
