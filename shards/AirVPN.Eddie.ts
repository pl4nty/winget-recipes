export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://airvpn.org/windows/',
		regex: /id="eddie_download_box"[^>]*data-version="(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://eddie.website/repository/eddie/{version}/eddie-ui_{version}_windows_x64_installer.exe',
		'https://eddie.website/repository/eddie/{version}/eddie-ui_{version}_windows_x86_installer.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://airvpn.org/windows/',
	},
});
