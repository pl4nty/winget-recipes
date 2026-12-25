export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hongfaqiu',
		repo: 'strata-manager',
	},
	urls: [
		'https://github.com/hongfaqiu/strata-manager/releases/download/v{version}/Strata.Manager_{version}_x64-setup.exe',
	],
});
