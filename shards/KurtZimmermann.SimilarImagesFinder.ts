// The vendor writes a version as 1.021 or 2.0.0.0; WinGet uses the 1.021 form.
export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kurtzimmermann.com/downif_en.html',
		regex: /Version (?<major>\d+)\.(?<a>\d)\.?(?<b>\d)\.?(?<c>\d)\b/i,
	},
	version: '{captures.major}.{captures.a}{captures.b}{captures.c}',
	urls: ['https://kurtzimmermann.com/files/SimilarImagesFinder.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://kurtzimmermann.com/downif_en.html',
	},
});
