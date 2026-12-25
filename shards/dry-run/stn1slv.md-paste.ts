export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stn1slv',
		repo: 'md-paste',
	},
	urls: [
		'https://github.com/stn1slv/md-paste/releases/download/v{version}/md-paste_Windows_x86_64.zip',
		'https://github.com/stn1slv/md-paste/releases/download/v{version}/md-paste_Windows_arm64.zip',
	],
});
