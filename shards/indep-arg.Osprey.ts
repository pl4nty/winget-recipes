export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'indep-arg',
		repo: 'Osprey',
	},
	urls: [
		'https://github.com/indep-arg/Osprey/releases/download/v{version}/osprey-{version}-windows-x86_64.zip',
	],
});
