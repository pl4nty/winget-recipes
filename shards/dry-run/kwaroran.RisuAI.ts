export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kwaroran',
		repo: 'Risuai',
	},
	urls: [
		'https://github.com/kwaroran/Risuai/releases/download/v{version}/RisuAI_{version}_x64-setup.exe',
	],
});
