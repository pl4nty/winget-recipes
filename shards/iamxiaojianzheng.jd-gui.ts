export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iamxiaojianzheng',
		repo: 'jd-gui',
	},
	urls: [
		{
			url: 'https://github.com/iamxiaojianzheng/jd-gui/releases/download/{github.rawTag}/jd-gui-windows-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
