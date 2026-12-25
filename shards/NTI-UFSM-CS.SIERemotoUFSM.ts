export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cusco.ccsul.ufsm.br/apis/download/Instalador-SIE-Remoto.exe'],
	state: {
		source: 'response-header',
		url: 'https://cusco.ccsul.ufsm.br/apis/download/Instalador-SIE-Remoto.exe',
		header: 'etag',
	},
	replace: true,
});
