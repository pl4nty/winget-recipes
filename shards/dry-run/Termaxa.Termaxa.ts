export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'termaxa',
		repo: 'termaxa',
	},
	urls: [
		'https://github.com/termaxa/termaxa/releases/download/v{version}/termaxa-windows-x86_64.exe',
	],
});
