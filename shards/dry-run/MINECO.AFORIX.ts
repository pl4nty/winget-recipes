export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://oficinavirtual.comercio.gob.es/AFORIXUpdater/',
		regex: /\/b>\s*Versión\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://oficinavirtual.comercio.gob.es/AFORIXUpdater/InstaladorAforix.exe'],
});
