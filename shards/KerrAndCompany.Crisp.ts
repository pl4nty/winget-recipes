export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://crispvideo.app/',
		regex: /Crisp-(\d+(?:\.\d+)+)-x64-setup\.exe/i,
	},
	urls: ['https://kerr-affiliate-hub.kerrco.workers.dev/pkg/crisp/Crisp-{version}-x64-setup.exe'],
});
