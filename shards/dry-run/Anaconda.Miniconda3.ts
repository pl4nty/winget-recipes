export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://repo.anaconda.com/miniconda/',
		regex: /href="Miniconda3-(py\d+_\d+(?:\.\d+)+-\d+)-Windows-x86_64\.exe"/i,
	},
	urls: ['https://repo.anaconda.com/miniconda/Miniconda3-{version}-Windows-x86_64.exe'],
});
