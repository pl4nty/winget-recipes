export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dongdongbh',
		repo: 'Mindwtr',
	},
	urls: [
		'https://github.com/dongdongbh/Mindwtr/releases/download/v{version}/mindwtr_{version}_x64-setup.exe',
	],
});
