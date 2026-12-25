export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yarnpkg',
		repo: 'yarn',
	},
	urls: ['https://github.com/yarnpkg/yarn/releases/download/{github.rawTag}/yarn-{version}.msi'],
});
