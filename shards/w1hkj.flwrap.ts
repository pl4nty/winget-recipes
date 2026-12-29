export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/fldigi/rss?path=/flwrap',
		regex: /\/flwrap\/flwrap-(\d+(?:\.\d+)+)_setup\.exe\//i,
	},
	urls: ['https://www.w1hkj.org/files/flwrap/flwrap-{version}_setup.exe'],
});
