export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bggRGjQaUbCoE',
		repo: 'PiliPlus',
	},
	urls: [
		'https://github.com/bggRGjQaUbCoE/PiliPlus/releases/download/{version}/PiliPlus_windows_{version}+5655_x64_setup.exe',
	],
});
