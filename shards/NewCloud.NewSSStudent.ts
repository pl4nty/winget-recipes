export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'http://www.newcloud.cn/downloads/',
		regex: /setup_newss_win_x64_student_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['http://www.newcloud.cn/downloads/setup_newss_win_x64_student_v{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'http://www.newcloud.cn/Home/About',
	},
});
