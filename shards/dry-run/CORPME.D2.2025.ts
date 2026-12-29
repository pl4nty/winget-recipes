export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.registradores.org/d2versiones/VersionesD2.htm',
		regex: /D2_2025=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.registradores.org/d2versiones/Instalar_D2_2025.exe'],
});
