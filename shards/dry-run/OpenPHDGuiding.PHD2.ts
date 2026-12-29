export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://openphdguiding.org/release-main-win.txt',
		regex: /phd2-(\d+(?:\.\d+)+)-installer\.exe/i,
	},
	urls: ['https://openphdguiding.org/phd2-{version}-installer.exe'],
});
