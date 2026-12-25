export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'newdee',
		repo: 'keepane',
	},
	urls: [
		'https://github.com/newdee/keepane/releases/download/v{version}/keepane-{version}-windows-x86_64.msi',
		'https://github.com/newdee/keepane/releases/download/v{version}/keepane-{version}-windows-x86_64-user.msi',
	],
});
