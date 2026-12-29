export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hwinfo.com/ver.txt',
		regex: /HW\d+UPD:(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.sac.sk/download/utildiag/hwi_{version|.|}x.exe'],
});
