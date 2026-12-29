export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mchehab',
		repo: 'zbar',
	},
	urls: [
		'https://github.com/mchehab/zbar/releases/download/{version}/zbar-win_i686-DShow.zip',
		'https://github.com/mchehab/zbar/releases/download/{version}/zbar-win_x86_64-DShow.zip',
	],
});
