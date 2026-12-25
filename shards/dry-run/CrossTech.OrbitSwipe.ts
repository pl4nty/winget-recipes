export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mitul002',
		repo: 'OrbitSwipe-Official',
	},
	urls: [
		'https://github.com/mitul002/OrbitSwipe-Official/releases/download/v{version}/OrbitSwipe.exe',
	],
});
