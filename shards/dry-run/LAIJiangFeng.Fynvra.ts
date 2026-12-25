export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LAIJiangFeng',
		repo: 'fynvra',
	},
	urls: [
		'https://github.com/LAIJiangFeng/fynvra/releases/download/v{version}/Fynvra-{version}-x64-setup.exe',
	],
});
