export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'socialmediatvtweet-tech',
		repo: 'osltxt-format',
	},
	urls: [
		'https://github.com/socialmediatvtweet-tech/osltxt-format/releases/download/{github.rawTag}/osltxt.exe',
	],
});
