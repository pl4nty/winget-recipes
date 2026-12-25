export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sm5bsz.com/linuxdsp/linrad.htm',
		regex: /archive\/setup-linrad-(?<version>\d+\.\d+)\.exe/i,
	},
	urls: ['https://www.sm5bsz.com/linuxdsp/archive/setup-linrad-{version}.exe'],
});
