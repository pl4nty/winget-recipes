export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ekoouu',
		repo: 'kojoomail',
	},
	urls: [
		'https://github.com/ekoouu/kojoomail/releases/download/v{version}/KojooMail_{version}_x64-setup.exe',
	],
});
