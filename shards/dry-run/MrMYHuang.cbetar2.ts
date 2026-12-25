export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrMYHuang',
		repo: 'cbetar2',
	},
	urls: [
		'https://github.com/MrMYHuang/cbetar2/releases/download/v{version}/cbetar2_{version}_win_x64.exe',
		'https://github.com/MrMYHuang/cbetar2/releases/download/v{version}/cbetar2_{version}_win_arm64.exe',
	],
});
