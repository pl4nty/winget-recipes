export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.argyllcms.com/downloadwin.html',
		regex: /Argyll_V(\d+(?:\.\d+)+)_win32_exe\.zip/i,
	},
	urls: [
		'https://www.argyllcms.com/Argyll_V{version}_win32_exe.zip',
		'https://www.argyllcms.com/Argyll_V{version}_win64_exe.zip',
		'https://www.argyllcms.com/Argyll_V{version}_win_arm64_exe.zip',
	],
});
