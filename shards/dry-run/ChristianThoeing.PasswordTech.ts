export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cthoeing',
		repo: 'passwordtech',
	},
	urls: [
		'https://github.com/cthoeing/passwordtech/releases/download/v{version}/PwTech-{version}-Setup.exe',
	],
});
