export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gtkd.org/download.html',
		regex: /https:\/\/gtkd\.org\/Downloads\/runtime\/gtk3\-runtime_(\d+(?:\.\d+)+)_64bit\.exe/i,
	},
	urls: ['https://gtkd.org/Downloads/runtime/gtk3-runtime_{version}_64bit.exe'],
});
