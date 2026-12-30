export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UnboundAngel',
		repo: 'RuForge',
	},
	urls: [
		'https://github.com/UnboundAngel/RuForge/releases/download/v{version}/RuForge_{version}_x64-setup.exe',
	],
});
