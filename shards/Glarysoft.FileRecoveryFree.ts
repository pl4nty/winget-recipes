export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.glarysoft.com/file-recovery-free/',
		regex: /Version: <span class="gu_ver">(\d+(?:\.\d+)+)<\/span>/i,
	},
	urls: ['https://download.glarysoft.com/FileRecovery_Free.exe'],
	replace: true,
});
