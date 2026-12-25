export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snoopwpf',
		repo: 'snoopwpf',
	},
	urls: ['https://github.com/snoopwpf/snoopwpf/releases/download/v{version}/Snoop.{version}.msi'],
});
