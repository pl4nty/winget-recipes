export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/tigervnc/rss?path=/stable',
		regex: /\/stable\/(\d+(?:\.\d+)+)\/tigervnc64-/i,
	},
	urls: [
		'https://sourceforge.net/projects/tigervnc/files/stable/{version}/tigervnc-{version}.exe/download',
		'https://sourceforge.net/projects/tigervnc/files/stable/{version}/tigervnc64-{version}.exe/download',
	],
});
