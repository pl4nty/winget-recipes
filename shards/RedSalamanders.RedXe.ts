export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RedSalamanders',
		repo: 'RedXe',
	},
	urls: [
		'https://github.com/RedSalamanders/RedXe/releases/download/v{version}/RedXe-{version}-x64-Portable.zip',
		'https://github.com/RedSalamanders/RedXe/releases/download/v{version}/RedXe-{version}-ARM64-Portable.zip',
	],
});
