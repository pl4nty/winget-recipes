export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://parsec.app/changelog',
		regex: /\)\s*driver\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://builds.parsec.app/vud/parsec-vud-{version}.exe'],
});
