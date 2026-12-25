export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GeoDaCenter',
		repo: 'geoda',
	},
	urls: [
		'https://github.com/GeoDaCenter/geoda/releases/download/v{version}/GeoDa_{version}_x86_Setup.exe',
		'https://github.com/GeoDaCenter/geoda/releases/download/v{version}/GeoDa_{version}_x64_Setup.exe',
		'https://github.com/GeoDaCenter/geoda/releases/download/v{version}/GeoDa_{version}_arm64_Setup.exe',
	],
});
