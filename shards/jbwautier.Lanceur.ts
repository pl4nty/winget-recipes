export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jibedoubleve',
		repo: 'lanceur-bis',
	},
	urls: [
		{
			url: 'https://github.com/jibedoubleve/lanceur-bis/releases/download/{github.rawTag}/Lanceur.{version}.setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
