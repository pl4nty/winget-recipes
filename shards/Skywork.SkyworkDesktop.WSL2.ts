export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://static-us-img.skywork.ai/skycode/changelog/index.html',
		regex: /Latest release[^v<]*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://static-us-img.skywork.ai/desktop-package/skywork-desktop-wsl2_{version}_x64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://static-us-img.skywork.ai/skycode/changelog/index.html',
	},
});
