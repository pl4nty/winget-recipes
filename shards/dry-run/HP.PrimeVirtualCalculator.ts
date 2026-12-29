export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://updates.moravia-consulting.com/',
		regex: /HP_Prime_Virtual_Calculator_(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: [
		'https://updates.moravia-consulting.com/HP_Prime_Virtual_Calculator_{version}.exe',
		'https://updates.moravia-consulting.com/HP_Prime_Virtual_Calculator_x64_{version}.exe',
	],
});
