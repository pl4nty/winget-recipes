export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/fldigi/rss?path=/flamp',
		regex: /\/flamp\/flamp-(\d+(?:\.\d+)+)_setup\.exe\//i,
	},
	urls: ['https://www.w1hkj.org/files/flamp/flamp-{version}_setup.exe'],
});
