export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/fxsound2/fxsound-app/HEAD/release/updates.txt',
		regex: /ProductVersion = ([\d.]+)/i,
	},
	urls: [
		'https://raw.githubusercontent.com/fxsound2/fxsound-app/HEAD/release/fxsound_setup.exe',
		'https://raw.githubusercontent.com/fxsound2/fxsound-app/HEAD/release/arm64/fxsound_setup.arm64.exe',
	],
});
