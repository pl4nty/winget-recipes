export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cliff-Lee',
		repo: 'melodex',
	},
	urls: [
		'https://github.com/Cliff-Lee/melodex/releases/download/v{version}/Melodex-Windows-x64-Setup.exe',
	],
});
