export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhanglun',
		repo: 'lettura',
	},
	urls: [
		'https://github.com/zhanglun/lettura/releases/latest/download/Lettura_{version}_x64_en-US.msi',
	],
});
