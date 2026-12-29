// The vendor writes a version as 2.078 or 2.0.7.8; WinGet uses the 2.078 form.
export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kurtzimmermann.com/downtp_en.html',
		regex: /\bv(?<major>\d+)\.(?<a>\d)\.?(?<b>\d)\.?(?<c>\d) \(/i,
	},
	version: '{captures.major}.{captures.a}{captures.b}{captures.c}',
	urls: ['https://kurtzimmermann.com/files/TweakPower.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://kurtzimmermann.com/downtp_en.html',
	},
});
