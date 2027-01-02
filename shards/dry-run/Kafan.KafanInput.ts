export default defineShard({
	strategy: 'page-match',
	pageMatch: { url: 'https://input.kfsafe.cn/', regex: /版本:\s*(\d+(?:\.\d+)+)/ },
	urls: ['https://input-download.kfsafe.cn/Kafan_Input.exe'],
	replace: true,
});
