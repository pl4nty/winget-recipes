export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'laurentvv',
		repo: 'cuty-ssh',
	},
	urls: [
		'https://github.com/laurentvv/cuty-ssh/releases/download/v{version}/cuty-ssh-v{version}-windows-x64.msi',
	],
});
