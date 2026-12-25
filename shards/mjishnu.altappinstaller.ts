export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mjishnu',
		repo: 'alt-app-installer',
	},
	urls: [
		{
			url: 'https://github.com/mjishnu/alt-app-installer/releases/download/v{version}/altappinstaller-v{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
