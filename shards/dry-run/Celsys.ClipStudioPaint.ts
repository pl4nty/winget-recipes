export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.clipstudio.net/en/dl/release_note/latest/',
		regex: /\s*\(Ver\.\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://vd.clipstudio.net/clipcontent/paint/app/{version|.|}/CSP_{version|.|}w_setup.exe',
	],
});
