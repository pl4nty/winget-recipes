export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tsuchim',
		repo: 'priority-gear',
	},
	urls: [
		'https://github.com/tsuchim/priority-gear/releases/download/v{version}/PriorityGear-v{version}-win-x64-installer.zip',
	],
});
