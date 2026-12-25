export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marchaesen',
		repo: 'vcxsrv',
	},
	urls: [
		'https://github.com/marchaesen/vcxsrv/releases/download/{version}/vcxsrv-64.{version}.installer.exe',
	],
});
