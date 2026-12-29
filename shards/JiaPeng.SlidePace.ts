export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hongjiapeng',
		repo: 'SlidePace',
	},
	urls: [
		'https://github.com/hongjiapeng/SlidePace/releases/download/v{version}/SlidePace-{version}-win-x64-Setup.exe',
	],
});
