export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://repo.anaconda.com/archive/',
		regex: /href="Anaconda3-(\d+\.\d+-\d+)-Windows-x86_64\.exe"/i,
	},
	urls: ['https://repo.anaconda.com/archive/Anaconda3-{version}-Windows-x86_64.exe'],
});
