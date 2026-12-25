export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grizzlypeak3d',
		repo: 'DJV',
	},
	urls: [
		'https://github.com/grizzlypeak3d/DJV/releases/download/{version}/djv-{version}-windows-amd64.zip',
		'https://github.com/grizzlypeak3d/DJV/releases/download/{version}/djv-{version}-windows-amd64.exe',
	],
});
