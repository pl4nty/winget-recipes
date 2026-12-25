export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lanxiuyun',
		repo: 'Catrace',
	},
	urls: [
		'https://github.com/lanxiuyun/Catrace/releases/download/v{version}/Catrace_{version}_x64-setup.exe',
	],
});
