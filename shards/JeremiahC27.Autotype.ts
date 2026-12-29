export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jeremiah-C27',
		repo: 'autotype-packages',
	},
	urls: [
		'https://github.com/Jeremiah-C27/autotype-packages/releases/download/v{version}/autotype.exe',
	],
});
