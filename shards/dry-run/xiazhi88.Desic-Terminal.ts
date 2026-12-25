export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiazhi88',
		repo: 'Desic-Terminal',
	},
	urls: [
		'https://github.com/xiazhi88/Desic-Terminal/releases/download/v{version}/Desic-Terminal_Windows-x64-setup.exe',
	],
});
