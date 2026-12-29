export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mgcpngn',
		repo: 'fusioncloud-site',
	},
	urls: [
		'https://github.com/mgcpngn/fusioncloud-site/releases/download/v{version}/FusionCloud.Installer.exe',
	],
});
