export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dupecare.com/',
		regex: />Version<td>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dupecare.com/download/dupecare.exe',
		'https://dupecare.com/download/dupecare-arm64.exe',
	],
});
