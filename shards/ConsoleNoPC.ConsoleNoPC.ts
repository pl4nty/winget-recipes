export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://consolenopc.com.br/atualizacoes/consolenopc-setup-75.exe'],
	state: { source: 'value', value: '{version}' },
});
