export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JohnnyMorganz',
		repo: 'StyLua',
	},
	urls: [
		'https://github.com/JohnnyMorganz/StyLua/releases/download/{github.rawTag}/stylua-windows-x86_64.zip',
	],
});
