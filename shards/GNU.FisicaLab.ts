export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ftp.gnu.org/gnu/fisicalab/',
		regex: /fisicalab-(\d+(?:\.\d+)+)-setup\.exe(?![\s\S]*fisicalab-\d+(?:\.\d+)+-setup\.exe)/i,
	},
	urls: ['https://ftp.gnu.org/gnu/fisicalab/fisicalab-{version}-setup.exe'],
});
