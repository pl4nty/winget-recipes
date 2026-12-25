export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.complang.tuwien.ac.at/forth/gforth/old/',
		regex: /gforth-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.complang.tuwien.ac.at/forth/gforth/old/gforth-{version}.exe'],
});
