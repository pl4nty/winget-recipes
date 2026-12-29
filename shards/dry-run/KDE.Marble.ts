export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://marble.kde.org/install.php',
		regex: /Marble-setup_(\d+(?:\.\d+)+)-1_x64\.exe/i,
	},
	urls: ['https://files.kde.org/marble/downloads/windows/Marble-setup_{version}-1_x64.exe'],
});
