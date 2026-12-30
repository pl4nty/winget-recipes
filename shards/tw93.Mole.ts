export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://mole.fit/Mole-Setup.exe'],
		regex: /Tw93\.Mole-(\d+(?:\.\d+)+)-win-x64-Setup\.exe/i,
	},
	urls: [
		'https://cdn.tw93.fun/mole/windows/Tw93.Mole-{version}-win-x64-Setup.exe',
		'https://cdn.tw93.fun/mole/windows/Tw93.Mole-{version}-win-arm64-Setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://mole.fit/windows/releases',
	},
});
