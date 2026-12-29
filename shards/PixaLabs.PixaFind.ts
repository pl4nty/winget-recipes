export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ishannaik',
		repo: 'pixafind-releases',
	},
	urls: [
		'https://github.com/Ishannaik/pixafind-releases/releases/download/v{version}/PixaFind_{version}_x64_en-US.msi',
	],
});
