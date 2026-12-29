export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LeeorNahum',
		repo: 'Diffscroll-Releases',
	},
	urls: [
		'https://github.com/LeeorNahum/Diffscroll-Releases/releases/download/v{version}/Diffscroll-v{version}-windows-x86_64-setup.exe',
	],
});
