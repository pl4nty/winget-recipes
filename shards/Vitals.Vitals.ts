export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dragoscv',
		repo: 'vitals',
	},
	urls: [
		'https://github.com/dragoscv/vitals/releases/download/{github.rawTag}/Vitals_{version}_x64-setup.exe',
		'https://github.com/dragoscv/vitals/releases/download/{github.rawTag}/Vitals_{version}_arm64-setup.exe',
	],
});
