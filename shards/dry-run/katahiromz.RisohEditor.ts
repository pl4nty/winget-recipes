export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'katahiromz',
		repo: 'RisohEditor',
	},
	urls: [
		'https://github.com/katahiromz/RisohEditor/releases/download/{version}/RisohEditor-{version}-portable.zip',
		'https://github.com/katahiromz/RisohEditor/releases/download/{version}/RisohEditor-{version}-x86-setup.exe',
		'https://github.com/katahiromz/RisohEditor/releases/download/{version}/RisohEditor-{version}-x64-setup.exe',
	],
});
