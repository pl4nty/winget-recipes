export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sbt',
		repo: 'sbt',
	},
	urls: ['https://github.com/sbt/sbt/releases/download/v{version}/sbt-{version}.msi'],
});
