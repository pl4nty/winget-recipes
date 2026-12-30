export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zacesshq',
		repo: 'profile',
	},
	urls: [
		'https://github.com/zacesshq/profile/releases/download/v{version}/zacess-profile-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
