export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wardian-app',
		repo: 'Wardian',
	},
	urls: [
		'https://github.com/wardian-app/Wardian/releases/download/v{version}/Wardian_{version}_x64-setup.exe',
	],
});
