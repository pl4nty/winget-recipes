export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.shutterencoder.com/',
		regex: /Shutter Encoder (\d+(?:\.\d+)+) Windows 64bits\.exe/i,
	},
	urls: ['https://www.shutterencoder.com/Shutter%20Encoder%20{version}%20Windows%2064bits.exe'],
});
