export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elves',
		repo: 'elvish',
	},
	urls: [
		{
			url: 'https://dl.elv.sh/windows-amd64/elvish-v{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://dl.elv.sh/windows-386/elvish-v{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
