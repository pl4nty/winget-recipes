export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qingwz1994',
		repo: 'easydb',
	},
	urls: [
		'https://github.com/qingwz1994/easydb/releases/download/v{version}/EasyDB_{version}_x64-setup.exe',
		'https://github.com/qingwz1994/easydb/releases/download/v{version}/EasyDB_{version}_x64_en-US.msi',
	],
});
