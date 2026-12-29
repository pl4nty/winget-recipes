export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Qisuk',
		repo: 'ShortCutTool',
	},
	urls: [
		'https://github.com/Qisuk/ShortCutTool/releases/download/v{version}/ShortCutTool-{version}-win-x64-setup.exe',
	],
});
