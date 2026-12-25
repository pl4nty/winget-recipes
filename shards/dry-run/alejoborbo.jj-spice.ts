export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alejoborbo',
		repo: 'jj-spice',
	},
	urls: [
		'https://github.com/alejoborbo/jj-spice/releases/download/v{version}/jj-spice_{version}_windows_amd64.zip',
	],
});
