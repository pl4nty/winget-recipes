export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://uztype.uz/yuklab-olish',
		regex: /dl\/UzType-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://uztype.uz/dl/UzType-Setup-{version}.exe'],
});
