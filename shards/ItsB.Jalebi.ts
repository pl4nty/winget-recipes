export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bhardwaj-shubham',
		repo: 'jalebi',
	},
	urls: [
		'https://github.com/bhardwaj-shubham/jalebi/releases/download/v{version}/jalebi_{version}_windows_amd64.zip',
	],
});
