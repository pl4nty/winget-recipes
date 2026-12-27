export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Taraflex',
		repo: 'voltglean',
	},
	urls: [
		'https://github.com/Taraflex/voltglean/releases/download/v{version}/voltglean-x86_64-pc-windows-msvc.zip',
		'https://github.com/Taraflex/voltglean/releases/download/v{version}/voltglean-i686-pc-windows-msvc.zip',
		'https://github.com/Taraflex/voltglean/releases/download/v{version}/voltglean-aarch64-pc-windows-msvc.zip',
	],
});
