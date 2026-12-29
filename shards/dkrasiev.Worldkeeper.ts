export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dkrasiev',
		repo: 'worldkeeper',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/dkrasiev/worldkeeper/releases/download/v{version}/worldkeeper_{version}_windows_amd64.zip',
		'https://github.com/dkrasiev/worldkeeper/releases/download/v{version}/worldkeeper_{version}_windows_arm64.zip',
	],
});
