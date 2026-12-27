export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyberskill-official',
		repo: 'cyberos',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/cyberskill-official/cyberos/releases/download/v{version}/CyberOS_{version}_x64-setup.exe',
	],
});
