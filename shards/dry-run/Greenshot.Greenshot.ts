export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'greenshot',
		repo: 'greenshot',
	},
	urls: [
		'https://github.com/greenshot/greenshot/releases/download/v{version}/Greenshot-INSTALLER-{version}-RELEASE.exe',
	],
});
