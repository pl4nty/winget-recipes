export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LeonSnajdr',
		repo: 'sast',
	},
	urls: [
		'https://github.com/LeonSnajdr/sast/releases/download/{version}/sast_{version}_x64_en-US.msi',
	],
});
