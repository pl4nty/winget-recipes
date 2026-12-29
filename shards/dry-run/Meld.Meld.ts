export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://meldmerge.org/',
		regex: /\/-\/releases\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://gitlab.gnome.org/api/v4/projects/301/packages/generic/meld/{version}/meld-{version}.exe',
	],
});
