export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abdulrehmankhan1901',
		repo: 'offtility-releases',
	},
	urls: [
		'https://github.com/abdulrehmankhan1901/offtility-releases/releases/download/v{version}/OffTility_{version}_x64-setup.exe',
	],
});
