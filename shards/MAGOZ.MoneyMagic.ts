export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://moneymagic.es',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://moneymagic.es/descargas/Instalar-MoneyMagic-{version}.exe'],
});
