export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pymol.org/',
		regex: /PyMOL-(\d+(?:\.\d+)+)-Windows-x86_64\.exe/i,
	},
	urls: [
		'https://storage.googleapis.com/pymol-storage/installers/PyMOL-{version}-Windows-x86_64.exe',
	],
});
