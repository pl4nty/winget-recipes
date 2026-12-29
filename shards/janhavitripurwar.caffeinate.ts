export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'janhavitripurwar',
		repo: 'caffeinate',
	},
	urls: [
		'https://github.com/janhavitripurwar/caffeinate/releases/download/v{version}/caffeinate.exe',
	],
});
