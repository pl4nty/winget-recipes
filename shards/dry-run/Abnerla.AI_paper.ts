export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abnerla',
		repo: 'AI_paper',
	},
	urls: [
		'https://github.com/Abnerla/AI_paper/releases/download/v{version}/AI_Paper-v{version}-windows-setup.exe',
	],
});
