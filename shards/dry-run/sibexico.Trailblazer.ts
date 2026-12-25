export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sibexico',
		repo: 'Trailblazer',
	},
	urls: [
		'https://github.com/sibexico/Trailblazer/releases/download/v{version}/trailblazer_{version}_windows_x86_64.exe',
	],
});
