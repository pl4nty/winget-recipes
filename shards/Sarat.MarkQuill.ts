export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sarat03',
		repo: 'markquill',
	},
	urls: [
		'https://github.com/sarat03/markquill/releases/download/{github.rawTag}/MarkQuill_{version}_win-x64-setup.exe',
		{
			url: 'https://github.com/sarat03/markquill/releases/download/{github.rawTag}/MarkQuill_{version}_win-arm-setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
