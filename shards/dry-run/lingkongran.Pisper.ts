export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ling-kong-ran',
		repo: 'pisper',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/ling-kong-ran/pisper/releases/download/v{version}/Pisper_{version}_windows_x86_64-setup.exe',
	],
});
