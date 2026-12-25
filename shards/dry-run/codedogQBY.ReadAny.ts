export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codedogQBY',
		repo: 'ReadAny',
	},
	urls: [
		'https://github.com/codedogQBY/ReadAny/releases/download/v{version}/ReadAny_{version}_x64-setup.exe',
		'https://github.com/codedogQBY/ReadAny/releases/download/v{version}/ReadAny_{version}_x64_en-US.msi',
	],
});
