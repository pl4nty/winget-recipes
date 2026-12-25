export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'susu3304',
		repo: 'InsaneMarmotMatrixLanguage',
	},
	urls: [
		'https://github.com/susu3304/InsaneMarmotMatrixLanguage/releases/download/v{version}/imm-windows-x64.zip',
	],
});
