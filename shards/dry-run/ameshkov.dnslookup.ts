export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ameshkov',
		repo: 'dnslookup',
	},
	urls: [
		'https://github.com/ameshkov/dnslookup/releases/download/v{version}/dnslookup-windows-386-v{version}.zip',
		'https://github.com/ameshkov/dnslookup/releases/download/v{version}/dnslookup-windows-amd64-v{version}.zip',
	],
});
