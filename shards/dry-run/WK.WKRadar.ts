export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://extranet2.wk.com.br/download-wk-radar/?versao=7.23'],
});
