export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fotor.com/windows/index.html',
		regex:
			/static\/desktop\/Fotor(?<version>\d+(?:\.\d+)+)_(?<build>[\d.]+)_x64_installer_official_windows_download\.exe/i,
	},
	urls: [
		'https://static.fotor.com/static/desktop/Fotor{version}_{captures.build}_x64_installer_official_windows_download.exe',
	],
});
