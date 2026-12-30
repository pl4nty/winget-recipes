export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://plainguide.online/session-nav.js',
		regex: /="(\d+(?:\.\d+)+)",\w+=`PLAINGuide-Setup-/i,
	},
	urls: ['https://plainguide.online/downloads/desktop/PLAINGuide-Setup-{version}-x64.exe'],
});
