export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.benthicsoftware.com/install/pledit7.htm',
		regex: /"\s*CONTENT="(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.benthicsoftware.com/apps/pledit7setup750_32bit.exe',
		'https://www.benthicsoftware.com/apps/pledit7setup750_64bit.exe',
	],
});
