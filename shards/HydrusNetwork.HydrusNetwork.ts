export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hydrusnetwork',
		repo: 'hydrus',
	},
	urls: [
		{
			url: 'https://github.com/hydrusnetwork/hydrus/releases/download/v{version}/Hydrus.Network.{version}.-.Windows.-.Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
