export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://repo.jellyfin.org/files/server/windows/latest-stable/amd64/',
		regex: /jellyfin_(\d+(?:\.\d+)+)_windows-x64\.exe/i,
	},
	urls: [
		'https://repo.jellyfin.org/files/server/windows/stable/v{version}/amd64/jellyfin_{version}_windows-x64.exe',
	],
});
