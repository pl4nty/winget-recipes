export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CodeForFire',
		repo: 'freizeichen',
	},
	urls: [
		'https://github.com/CodeForFire/freizeichen/releases/download/v{version}/freizeichen-{version}-windows-x64.msi',
	],
});
