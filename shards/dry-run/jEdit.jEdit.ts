export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/jedit/rss?path=/jedit',
		regex: /\/jedit\/(\d+(?:\.\d+)+)\/jedit[\d.]+install\.exe/i,
	},
	urls: [
		'https://downloads.sourceforge.net/project/jedit/jedit/{version}/jedit{version}install.exe',
	],
});
