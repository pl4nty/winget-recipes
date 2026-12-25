export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nunit',
		repo: 'nunit',
	},
	urls: [
		'https://github.com/nunit/nunit/releases/download/v{version}/NUnit.Framework-{version}.zip',
		'https://github.com/nunit/nunit/releases/download/v{version}/NUnit.Framework-{version}.zip',
	],
});
