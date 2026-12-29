export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnInsomniacy',
		repo: 'rayburst',
	},
	urls: [
		'https://github.com/AnInsomniacy/rayburst/releases/download/v{version}/MotrixNext_{version}_x64-setup.exe',
		'https://github.com/AnInsomniacy/rayburst/releases/download/v{version}/MotrixNext_{version}_arm64-setup.exe',
	],
});
