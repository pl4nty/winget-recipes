export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.kde.org/stable/kdevelop/5.5.0/bin/windows/',
		regex: /kdevelop-(\d+(?:\.\d+)+)-x64-setup\.exe/i,
	},
	urls: [
		'https://download.kde.org/stable/kdevelop/{version}/bin/windows/kdevelop-{version}-x64-setup.exe',
	],
});
