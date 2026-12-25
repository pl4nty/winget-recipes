export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'osquery',
		repo: 'osquery',
	},
	urls: ['https://github.com/osquery/osquery/releases/download/{version}/osquery-{version}.msi'],
});
