export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://filedini.app/download',
		regex: /installer\.filedini\.app\/Filedini-(\d+(?:\.\d+)+)-Installer\.exe/i,
	},
	urls: ['https://installer.filedini.app/Filedini-{version}-Installer.exe'],
});
