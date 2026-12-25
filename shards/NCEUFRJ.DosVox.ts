export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://intervox.nce.ufrj.br/dosvox/download.htm',
		regex: /Baixe o Dosvox (\d+(?:\.\d+)+) completo para Windows/i,
	},
	urls: ['https://intervox.nce.ufrj.br/dosvox/programas/dv{version|.|}-setup.exe'],
});
