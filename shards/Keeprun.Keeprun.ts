export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yobotn',
		repo: 'keeprun',
	},
	urls: [
		'https://github.com/yobotn/keeprun/releases/download/v{version}/Keeprun_{version}_x64_en-US.msi',
	],
});
