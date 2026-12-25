export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scursel',
		repo: 'aviso-de-reinicio',
	},
	urls: [
		{
			url: 'https://github.com/scursel/aviso-de-reinicio/releases/download/v{version}/Instalador-AvisoDeReinicio-v{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/scursel/aviso-de-reinicio/releases/download/v{version}/Instalador-AvisoDeReinicio-v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
