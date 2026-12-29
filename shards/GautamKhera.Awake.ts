export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gautamkhera',
		repo: 'awake',
	},
	urls: [
		'https://github.com/gautamkhera/awake/releases/download/v{version}/awake.exe',
	],
});
