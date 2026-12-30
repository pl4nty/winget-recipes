export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DuckDuckStudio',
		repo: 'Fufu_Tools',
	},
	urls: [
		'https://github.com/DuckDuckStudio/Fufu_Tools/releases/download/v{version}/Fufu_Tools_Setup.v{version}.exe',
	],
});
